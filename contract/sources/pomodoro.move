module pomodoro_timer::pomodoro {
    use std::signer;
    use aptos_framework::timestamp;

    // Error codes
    /// Timer not found for this user
    const ETIMER_NOT_FOUND: u64 = 1;
    /// Timer is already running
    const ETIMER_RUNNING: u64 = 2;
    /// Timer is not running
    const ETIMER_NOT_RUNNING: u64 = 3;
    /// Invalid duration provided
    const EINVALID_DURATION: u64 = 4;

    // Constants
    const DEFAULT_WORK_DURATION: u64 = 1500; // 25 minutes in seconds
    const DEFAULT_BREAK_DURATION: u64 = 300; // 5 minutes in seconds
    const MIN_DURATION: u64 = 60; // 1 minute minimum
    const MAX_DURATION: u64 = 3600; // 60 minutes maximum

    // Timer state and user preferences stored directly under user account
    struct PomodoroTimer has key {
        // Timer state
        is_running: bool,
        is_work_session: bool,
        start_time: u64,
        session_duration: u64,
        
        // Statistics
        completed_sessions: u64,
        total_work_time: u64,
        
        // User preferences
        work_duration: u64,
        break_duration: u64,
    }

    // Initialize a new Pomodoro timer for the user
    public entry fun initialize_timer(user: &signer) {
        assert!(!exists<PomodoroTimer>(signer::address_of(user)), ETIMER_NOT_FOUND);
        
        move_to(user, PomodoroTimer {
            is_running: false,
            is_work_session: true,
            start_time: 0,
            session_duration: DEFAULT_WORK_DURATION,
            completed_sessions: 0,
            total_work_time: 0,
            work_duration: DEFAULT_WORK_DURATION,
            break_duration: DEFAULT_BREAK_DURATION,
        });
    }

    // Start a timer session
    public entry fun start_timer(user: &signer) acquires PomodoroTimer {
        let user_addr = signer::address_of(user);
        assert!(exists<PomodoroTimer>(user_addr), ETIMER_NOT_FOUND);
        let timer = borrow_global_mut<PomodoroTimer>(user_addr);
        
        assert!(!timer.is_running, ETIMER_RUNNING);
        
        let current_time = timestamp::now_seconds();
        timer.is_running = true;
        timer.start_time = current_time;
        
        // Set duration based on session type
        if (timer.is_work_session) {
            timer.session_duration = timer.work_duration;
        } else {
            timer.session_duration = timer.break_duration;
        };
    }

    // Stop the current timer session
    public entry fun stop_timer(user: &signer) acquires PomodoroTimer {
        let user_addr = signer::address_of(user);
        assert!(exists<PomodoroTimer>(user_addr), ETIMER_NOT_FOUND);
        let timer = borrow_global_mut<PomodoroTimer>(user_addr);
        
        assert!(timer.is_running, ETIMER_NOT_RUNNING);
        
        let current_time = timestamp::now_seconds();
        let elapsed_time = current_time - timer.start_time;
        
        // If this was a work session and completed, count it
        if (timer.is_work_session && elapsed_time >= timer.session_duration) {
            timer.completed_sessions = timer.completed_sessions + 1;
        };
        
        // Add to total work time if it was a work session
        if (timer.is_work_session) {
            timer.total_work_time = timer.total_work_time + elapsed_time;
        };
        
        timer.is_running = false;
        timer.start_time = 0;
    }

    // Complete current session and switch to the other session type
    public entry fun complete_session(user: &signer) acquires PomodoroTimer {
        let user_addr = signer::address_of(user);
        assert!(exists<PomodoroTimer>(user_addr), ETIMER_NOT_FOUND);
        let timer = borrow_global_mut<PomodoroTimer>(user_addr);
        
        assert!(timer.is_running, ETIMER_NOT_RUNNING);
        
        let current_time = timestamp::now_seconds();
        let elapsed_time = current_time - timer.start_time;
        
        // Mark session as completed if it's a work session
        if (timer.is_work_session) {
            timer.completed_sessions = timer.completed_sessions + 1;
            timer.total_work_time = timer.total_work_time + elapsed_time;
        };
        
        // Switch session type
        timer.is_work_session = !timer.is_work_session;
        timer.is_running = false;
        timer.start_time = 0;
    }

    // Reset timer to initial state
    public entry fun reset_timer(user: &signer) acquires PomodoroTimer {
        let user_addr = signer::address_of(user);
        assert!(exists<PomodoroTimer>(user_addr), ETIMER_NOT_FOUND);
        let timer = borrow_global_mut<PomodoroTimer>(user_addr);
        
        timer.is_running = false;
        timer.is_work_session = true;
        timer.start_time = 0;
        timer.session_duration = timer.work_duration;
    }

    // Update user preferences for work duration
    public entry fun set_work_duration(user: &signer, duration_seconds: u64) acquires PomodoroTimer {
        assert!(duration_seconds >= MIN_DURATION && duration_seconds <= MAX_DURATION, EINVALID_DURATION);
        
        let user_addr = signer::address_of(user);
        assert!(exists<PomodoroTimer>(user_addr), ETIMER_NOT_FOUND);
        let timer = borrow_global_mut<PomodoroTimer>(user_addr);
        
        timer.work_duration = duration_seconds;
    }

    // Update user preferences for break duration
    public entry fun set_break_duration(user: &signer, duration_seconds: u64) acquires PomodoroTimer {
        assert!(duration_seconds >= MIN_DURATION && duration_seconds <= MAX_DURATION, EINVALID_DURATION);
        
        let user_addr = signer::address_of(user);
        assert!(exists<PomodoroTimer>(user_addr), ETIMER_NOT_FOUND);
        let timer = borrow_global_mut<PomodoroTimer>(user_addr);
        
        timer.break_duration = duration_seconds;
    }


    // View function to get current timer state
    #[view]
    public fun get_timer_state(user_addr: address): (bool, bool, u64, u64, u64) acquires PomodoroTimer {
        assert!(exists<PomodoroTimer>(user_addr), ETIMER_NOT_FOUND);
        let timer = borrow_global<PomodoroTimer>(user_addr);
        
        let current_time = timestamp::now_seconds();
        let time_left = if (timer.is_running && current_time >= timer.start_time) {
            let elapsed = current_time - timer.start_time;
            if (elapsed >= timer.session_duration) {
                0
            } else {
                timer.session_duration - elapsed
            }
        } else {
            timer.session_duration
        };
        
        (timer.is_running, timer.is_work_session, time_left, timer.completed_sessions, timer.total_work_time)
    }

    // View function to get user preferences
    #[view]
    public fun get_user_preferences(user_addr: address): (u64, u64) acquires PomodoroTimer {
        assert!(exists<PomodoroTimer>(user_addr), ETIMER_NOT_FOUND);
        let timer = borrow_global<PomodoroTimer>(user_addr);
        (timer.work_duration, timer.break_duration)
    }

    // View function to check if timer exists for user
    #[view]
    public fun timer_exists(user_addr: address): bool {
        exists<PomodoroTimer>(user_addr)
    }
}