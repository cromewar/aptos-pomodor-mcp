#[test_only]
module pomodoro_timer::pomodoro_tests {
    use std::signer;
    use aptos_framework::timestamp;
    use aptos_framework::account;
    use pomodoro_timer::pomodoro;

    #[test(aptos_framework = @0x1, user = @0x123)]
    // Test timer initialization
    fun test_initialize_timer(aptos_framework: &signer, user: &signer) {
        // Initialize timestamp for testing
        timestamp::set_time_has_started_for_testing(aptos_framework);
        
        let user_addr = signer::address_of(user);
        account::create_account_for_test(user_addr);
        
        // Initialize timer
        pomodoro::initialize_timer(user);
        
        // Check that timer exists and is in correct initial state
        assert!(pomodoro::timer_exists(user_addr), 1);
        
        let (is_running, is_work_session, time_left, completed_sessions, total_work_time) = 
            pomodoro::get_timer_state(user_addr);
        
        assert!(!is_running, 2);
        assert!(is_work_session, 3);
        assert!(time_left == 1500, 4); // Default work duration
        assert!(completed_sessions == 0, 5);
        assert!(total_work_time == 0, 6);
        
        let (work_duration, break_duration) = pomodoro::get_user_preferences(user_addr);
        assert!(work_duration == 1500, 7);
        assert!(break_duration == 300, 8);
    }

    #[test(aptos_framework = @0x1, user = @0x123)]
    // Test starting and stopping timer
    fun test_start_stop_timer(aptos_framework: &signer, user: &signer) {
        // Initialize timestamp for testing
        timestamp::set_time_has_started_for_testing(aptos_framework);
        timestamp::update_global_time_for_test_secs(100);
        
        let user_addr = signer::address_of(user);
        account::create_account_for_test(user_addr);
        
        // Initialize and start timer
        pomodoro::initialize_timer(user);
        pomodoro::start_timer(user);
        
        let (is_running, is_work_session, _, _, _) = pomodoro::get_timer_state(user_addr);
        assert!(is_running, 1);
        assert!(is_work_session, 2);
        
        // Advance time and stop timer
        timestamp::update_global_time_for_test_secs(200);
        pomodoro::stop_timer(user);
        
        let (is_running, _, _, _, total_work_time) = pomodoro::get_timer_state(user_addr);
        assert!(!is_running, 3);
        assert!(total_work_time == 100, 4); // 100 seconds of work time
    }

    #[test(aptos_framework = @0x1, user = @0x123)]
    // Test completing a work session
    fun test_complete_work_session(aptos_framework: &signer, user: &signer) {
        // Initialize timestamp for testing
        timestamp::set_time_has_started_for_testing(aptos_framework);
        timestamp::update_global_time_for_test_secs(100);
        
        let user_addr = signer::address_of(user);
        account::create_account_for_test(user_addr);
        
        // Initialize and start timer
        pomodoro::initialize_timer(user);
        pomodoro::start_timer(user);
        
        // Advance time past work duration and complete session
        timestamp::update_global_time_for_test_secs(1700); // 1600 seconds elapsed
        pomodoro::complete_session(user);
        
        let (is_running, is_work_session, _, completed_sessions, total_work_time) = 
            pomodoro::get_timer_state(user_addr);
        
        assert!(!is_running, 1);
        assert!(!is_work_session, 2); // Should switch to break
        assert!(completed_sessions == 1, 3);
        assert!(total_work_time == 1600, 4);
    }

    #[test(aptos_framework = @0x1, user = @0x123)]
    // Test setting custom durations
    fun test_set_durations(aptos_framework: &signer, user: &signer) {
        // Initialize timestamp for testing
        timestamp::set_time_has_started_for_testing(aptos_framework);
        
        let user_addr = signer::address_of(user);
        account::create_account_for_test(user_addr);
        
        // Initialize timer and set custom durations
        pomodoro::initialize_timer(user);
        pomodoro::set_work_duration(user, 1800); // 30 minutes
        pomodoro::set_break_duration(user, 600); // 10 minutes
        
        let (work_duration, break_duration) = pomodoro::get_user_preferences(user_addr);
        assert!(work_duration == 1800, 1);
        assert!(break_duration == 600, 2);
    }

    #[test(aptos_framework = @0x1, user = @0x123)]
    // Test reset timer functionality
    fun test_reset_timer(aptos_framework: &signer, user: &signer) {
        // Initialize timestamp for testing
        timestamp::set_time_has_started_for_testing(aptos_framework);
        timestamp::update_global_time_for_test_secs(100);
        
        let user_addr = signer::address_of(user);
        account::create_account_for_test(user_addr);
        
        // Initialize, start, and then reset timer
        pomodoro::initialize_timer(user);
        pomodoro::start_timer(user);
        timestamp::update_global_time_for_test_secs(200);
        pomodoro::reset_timer(user);
        
        let (is_running, is_work_session, time_left, _, _) = pomodoro::get_timer_state(user_addr);
        assert!(!is_running, 1);
        assert!(is_work_session, 2);
        assert!(time_left == 1500, 3); // Back to default work duration
    }

    #[test(aptos_framework = @0x1, user = @0x123)]
    #[expected_failure(abort_code = 2, location = pomodoro_timer::pomodoro)]
    // Test starting timer when already running should fail
    fun test_start_running_timer_fails(aptos_framework: &signer, user: &signer) {
        // Initialize timestamp for testing
        timestamp::set_time_has_started_for_testing(aptos_framework);
        
        let user_addr = signer::address_of(user);
        account::create_account_for_test(user_addr);
        
        pomodoro::initialize_timer(user);
        pomodoro::start_timer(user);
        pomodoro::start_timer(user); // Should fail
    }

    #[test(aptos_framework = @0x1, user = @0x123)]
    #[expected_failure(abort_code = 4, location = pomodoro_timer::pomodoro)]
    // Test setting invalid duration should fail
    fun test_invalid_duration_fails(aptos_framework: &signer, user: &signer) {
        // Initialize timestamp for testing
        timestamp::set_time_has_started_for_testing(aptos_framework);
        
        let user_addr = signer::address_of(user);
        account::create_account_for_test(user_addr);
        
        pomodoro::initialize_timer(user);
        pomodoro::set_work_duration(user, 30); // Too short, should fail
    }
}