import { useState, useEffect } from 'react';
import { useWallet } from '@aptos-labs/wallet-adapter-react';
import { useToast } from '@/components/ui/use-toast';
import { timerExists } from '@/view-functions/timerExists';
import { getTimerState, TimerState } from '@/view-functions/getTimerState';
import { getUserPreferences, UserPreferences } from '@/view-functions/getUserPreferences';
import { initializeTimer } from '@/entry-functions/initializeTimer';
import { startTimer } from '@/entry-functions/startTimer';
import { stopTimer } from '@/entry-functions/stopTimer';
import { resetTimer } from '@/entry-functions/resetTimer';
import { completeSession } from '@/entry-functions/completeSession';
import { setWorkDuration } from '@/entry-functions/setWorkDuration';
import { setBreakDuration } from '@/entry-functions/setBreakDuration';
import { Play, Pause, RotateCcw, Settings, CheckCircle } from 'lucide-react';

export function PomodoroTimer() {
  const { account, signAndSubmitTransaction } = useWallet();
  const { toast } = useToast();
  
  const [timerState, setTimerState] = useState<TimerState | null>(null);
  const [userPrefs, setUserPrefs] = useState<UserPreferences | null>(null);
  const [isInitialized, setIsInitialized] = useState<boolean>(false);
  const [loading, setLoading] = useState<boolean>(false);
  const [showSettings, setShowSettings] = useState<boolean>(false);
  const [newWorkDuration, setNewWorkDuration] = useState<number>(25);
  const [newBreakDuration, setNewBreakDuration] = useState<number>(5);
  
  // Poll timer state every second when timer is running
  useEffect(() => {
    if (!account?.address || !isInitialized) return;
    
    const interval = setInterval(() => {
      fetchTimerData();
    }, 1000);
    
    return () => clearInterval(interval);
  }, [account?.address, isInitialized, timerState?.isRunning]);
  
  // Initial data fetch
  useEffect(() => {
    if (account?.address) {
      checkTimerInitialization();
    }
  }, [account?.address]);
  
  const checkTimerInitialization = async () => {
    if (!account?.address) return;
    
    try {
      const exists = await timerExists({ userAddr: account.address.toString() });
      setIsInitialized(exists);
      
      if (exists) {
        await fetchTimerData();
      }
    } catch (error) {
      console.error('Error checking timer:', error);
    }
  };
  
  const fetchTimerData = async () => {
    if (!account?.address) return;
    
    try {
      const [state, prefs] = await Promise.all([
        getTimerState({ userAddr: account.address.toString() }),
        getUserPreferences({ userAddr: account.address.toString() })
      ]);
      
      setTimerState(state);
      setUserPrefs(prefs);
      setNewWorkDuration(Math.floor(prefs.workDuration / 60));
      setNewBreakDuration(Math.floor(prefs.breakDuration / 60));
    } catch (error) {
      console.error('Error fetching timer data:', error);
    }
  };
  
  const handleInitialize = async () => {
    if (!account?.address) return;
    
    setLoading(true);
    try {
      await signAndSubmitTransaction(initializeTimer({}));
      
      setIsInitialized(true);
      await fetchTimerData();
      
      toast({
        title: 'Success',
        description: 'Pomodoro timer initialized!',
      });
    } catch (error: any) {
      console.error('Error initializing timer:', error);
      toast({
        title: 'Error',
        description: error.message || 'Failed to initialize timer',
        variant: 'destructive',
      });
    } finally {
      setLoading(false);
    }
  };
  
  const handleStart = async () => {
    if (!account?.address) return;
    
    setLoading(true);
    try {
      await signAndSubmitTransaction(startTimer({}));
      
      await fetchTimerData();
      
      toast({
        title: 'Timer Started',
        description: `${timerState?.isWorkSession ? 'Work' : 'Break'} session started!`,
      });
    } catch (error: any) {
      console.error('Error starting timer:', error);
      toast({
        title: 'Error',
        description: error.message || 'Failed to start timer',
        variant: 'destructive',
      });
    } finally {
      setLoading(false);
    }
  };
  
  const handleStop = async () => {
    if (!account?.address) return;
    
    setLoading(true);
    try {
      await signAndSubmitTransaction(stopTimer({}));
      
      await fetchTimerData();
      
      toast({
        title: 'Timer Stopped',
        description: 'Session stopped and progress saved!',
      });
    } catch (error: any) {
      console.error('Error stopping timer:', error);
      toast({
        title: 'Error',
        description: error.message || 'Failed to stop timer',
        variant: 'destructive',
      });
    } finally {
      setLoading(false);
    }
  };
  
  const handleReset = async () => {
    if (!account?.address) return;
    
    setLoading(true);
    try {
      await signAndSubmitTransaction(resetTimer({}));
      
      await fetchTimerData();
      
      toast({
        title: 'Timer Reset',
        description: 'Timer has been reset to work session!',
      });
    } catch (error: any) {
      console.error('Error resetting timer:', error);
      toast({
        title: 'Error',
        description: error.message || 'Failed to reset timer',
        variant: 'destructive',
      });
    } finally {
      setLoading(false);
    }
  };
  
  const handleComplete = async () => {
    if (!account?.address) return;
    
    setLoading(true);
    try {
      await signAndSubmitTransaction(completeSession({}));
      
      await fetchTimerData();
      
      // Play audio notification
      const audio = new Audio('data:audio/wav;base64,UklGRnoGAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQoGAACBhYqFbF1fdJivrJBhNjVgodDbq2EcBj+a2/LDciUFLIHO8tiJNwgZaLvt559NEAxQp+PwtmMcBjiR1/LMeSwFJHfH8N2QQAoUXrTp66hVFApGn+DyvmEZBjiR1/LNeSsFJHfH8N2QQAoUXrTp66hVFApGn+DyvmEZBjiR1/LNeSsFJHfH8N2QQAoUXrTp66hVFApGn+DyvmEZBjiR1/LNeSsFJHfH8N2QQAoUXrTp66hVFApGn+DyvmEZBjiR1/LNeSsFJHfH8N2QQAoUXrTp66hVFApGn+DyvmEZBjiR1/LNeSsFJHfH8N2QQAoUXrTp66hVFApGn+DyvmEZ');
      audio.play().catch(() => {});
      
      toast({
        title: 'Session Complete!',
        description: `${timerState?.isWorkSession ? 'Work' : 'Break'} session completed! Switching to ${timerState?.isWorkSession ? 'break' : 'work'}.`,
      });
    } catch (error: any) {
      console.error('Error completing session:', error);
      toast({
        title: 'Error',
        description: error.message || 'Failed to complete session',
        variant: 'destructive',
      });
    } finally {
      setLoading(false);
    }
  };
  
  const handleUpdateSettings = async () => {
    if (!account?.address) return;
    
    setLoading(true);
    try {
      const workSeconds = newWorkDuration * 60;
      const breakSeconds = newBreakDuration * 60;
      
      await Promise.all([
        signAndSubmitTransaction(setWorkDuration({ durationSeconds: workSeconds })),
        signAndSubmitTransaction(setBreakDuration({ durationSeconds: breakSeconds }))
      ]);
      
      await fetchTimerData();
      setShowSettings(false);
      
      toast({
        title: 'Settings Updated',
        description: `Work: ${newWorkDuration}min, Break: ${newBreakDuration}min`,
      });
    } catch (error: any) {
      console.error('Error updating settings:', error);
      toast({
        title: 'Error',
        description: error.message || 'Failed to update settings',
        variant: 'destructive',
      });
    } finally {
      setLoading(false);
    }
  };
  
  const formatTime = (seconds: number): string => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };
  
  if (!account?.address) {
    return (
      <div className="card text-center">
        <h2 className="text-2xl font-bold mb-4">🍅 Pomodoro Timer</h2>
        <p className="text-gray-600">Connect your wallet to start using the Pomodoro timer!</p>
      </div>
    );
  }
  
  if (!isInitialized) {
    return (
      <div className="card text-center">
        <h2 className="text-2xl font-bold mb-4">🍅 Pomodoro Timer</h2>
        <p className="text-gray-600 mb-6">Initialize your personal Pomodoro timer on Aptos blockchain.</p>
        <button
          onClick={handleInitialize}
          disabled={loading}
          className="bg-blue-500 hover:bg-blue-600 text-white font-semibold py-3 px-6 rounded-lg disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {loading ? 'Initializing...' : 'Initialize Timer'}
        </button>
      </div>
    );
  }
  
  if (!timerState || !userPrefs) {
    return (
      <div className="card text-center">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-500 mx-auto"></div>
        <p className="mt-4 text-gray-600">Loading timer data...</p>
      </div>
    );
  }
  
  return (
    <div className="max-w-md mx-auto">
      <div className="card text-center">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold">🍅 Pomodoro Timer</h2>
          <button
            onClick={() => setShowSettings(!showSettings)}
            className="p-2 hover:bg-gray-100 rounded-lg"
          >
            <Settings className="h-5 w-5" />
          </button>
        </div>
        
        {/* Session Type Indicator */}
        <div className={`inline-block px-4 py-2 rounded-full text-sm font-semibold mb-6 ${
          timerState.isWorkSession 
            ? 'bg-red-100 text-red-800' 
            : 'bg-green-100 text-green-800'
        }`}>
          {timerState.isWorkSession ? '🔥 Work Session' : '☕ Break Time'}
        </div>
        
        {/* Timer Display */}
        <div className="text-6xl font-mono font-bold mb-8 text-gray-800">
          {formatTime(timerState.timeLeft)}
        </div>
        
        {/* Control Buttons */}
        <div className="flex justify-center gap-3 mb-6">
          {!timerState.isRunning ? (
            <button
              onClick={handleStart}
              disabled={loading}
              className="flex items-center gap-2 bg-green-500 hover:bg-green-600 text-white font-semibold py-3 px-6 rounded-lg disabled:opacity-50"
            >
              <Play className="h-5 w-5" />
              Start
            </button>
          ) : (
            <button
              onClick={handleStop}
              disabled={loading}
              className="flex items-center gap-2 bg-orange-500 hover:bg-orange-600 text-white font-semibold py-3 px-6 rounded-lg disabled:opacity-50"
            >
              <Pause className="h-5 w-5" />
              Pause
            </button>
          )}
          
          <button
            onClick={handleReset}
            disabled={loading}
            className="flex items-center gap-2 bg-gray-500 hover:bg-gray-600 text-white font-semibold py-3 px-6 rounded-lg disabled:opacity-50"
          >
            <RotateCcw className="h-5 w-5" />
            Reset
          </button>
          
          {timerState.isRunning && timerState.timeLeft === 0 && (
            <button
              onClick={handleComplete}
              disabled={loading}
              className="flex items-center gap-2 bg-blue-500 hover:bg-blue-600 text-white font-semibold py-3 px-6 rounded-lg disabled:opacity-50"
            >
              <CheckCircle className="h-5 w-5" />
              Complete
            </button>
          )}
        </div>
        
        {/* Statistics */}
        <div className="grid grid-cols-2 gap-4 text-center text-sm text-gray-600">
          <div>
            <div className="font-semibold text-2xl text-gray-800">{timerState.completedSessions}</div>
            <div>Completed Sessions</div>
          </div>
          <div>
            <div className="font-semibold text-2xl text-gray-800">
              {Math.floor(timerState.totalWorkTime / 3600)}h {Math.floor((timerState.totalWorkTime % 3600) / 60)}m
            </div>
            <div>Total Work Time</div>
          </div>
        </div>
      </div>
      
      {/* Settings Panel */}
      {showSettings && (
        <div className="card mt-4">
          <h3 className="text-lg font-semibold mb-4">Settings</h3>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Work Duration (minutes)
              </label>
              <input
                type="number"
                min="1"
                max="60"
                value={newWorkDuration}
                onChange={(e) => setNewWorkDuration(parseInt(e.target.value) || 25)}
                className="w-full p-2 border border-gray-300 rounded-md"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Break Duration (minutes)
              </label>
              <input
                type="number"
                min="1"
                max="60"
                value={newBreakDuration}
                onChange={(e) => setNewBreakDuration(parseInt(e.target.value) || 5)}
                className="w-full p-2 border border-gray-300 rounded-md"
              />
            </div>
            <div className="flex gap-2">
              <button
                onClick={handleUpdateSettings}
                disabled={loading}
                className="flex-1 bg-blue-500 hover:bg-blue-600 text-white font-semibold py-2 px-4 rounded-md disabled:opacity-50"
              >
                {loading ? 'Updating...' : 'Update Settings'}
              </button>
              <button
                onClick={() => setShowSettings(false)}
                className="flex-1 bg-gray-300 hover:bg-gray-400 text-gray-700 font-semibold py-2 px-4 rounded-md"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}