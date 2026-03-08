//This is the main component for the Pomodoro Timer. It contains the timer logic and the UI for the timer.
//It uses useState, useEffect, useRef, and useCallback
//It imports TimerDisplay, Controls, LengthSetting, and Alert.
//The states include sessionLength, breakLength, currentMode, preModeRef,currentTime, isRunning, and isAlerting.
//The default session length is 25 minutes and the default break length is 5 minutes with a default mode 'session'.
//The component has a startTimer function that starts the timer.

'use client';
import React, { useState, useEffect, useRef } from 'react';
import TimerDisplay from './TimerDisplay';
import Controls from './Controls';
import LengthSetting from './LengthSetting';
import Alert from './Alert';

const PomodoroTimer: React.FC = () => {
  const [sessionLength, setSessionLength] = useState(25); // in seconds
  const [breakLength, setBreakLength] = useState(5); // in seconds
  const [currentMode, setCurrentMode] = useState<'session' | 'break'>('session');
  const preModeRef = useRef<'session' | 'break'>('session');
  const [currentTime, setCurrentTime] = useState(sessionLength * 60); // in seconds
  const [isRunning, setIsRunning] = useState(false);
  const [isAlerting, setIsAlerting] = useState(false);
  const [alertMessage, setAlertMessage] = useState('');

useEffect(() => {
  if(!isRunning) return;

  const switchMode = () => {
    const nextMode = currentMode === 'session' ? 'break' : 'session';
    const nextTime = (nextMode === 'session' ? sessionLength : breakLength) * 60;
    setCurrentMode(nextMode);
    setCurrentTime(nextTime);
  };

  const interval = setInterval(() => {
    setCurrentTime((prevTime) => {
      if (prevTime <= 0) {
          const previousMode = preModeRef.current;
          setAlertMessage(previousMode === 'session' ? 'Time for a break.' : 'Break complete! Time to get back to work.');
          setIsAlerting(true);
          setIsRunning(false);
          switchMode();
          return 0;
      }
      return prevTime - 1;
    });
  }, 1000);

  return () => clearInterval(interval);
}, [isRunning, currentMode, breakLength, sessionLength]);

useEffect(() => {
  preModeRef.current = currentMode;
}, [currentMode]);

     const handleStartStop = () => {
        setIsRunning((prev) => !prev);
        if (isAlerting) setIsAlerting(false); 
      };

     const handleReset = () => {
        setIsRunning(false);
        setCurrentMode('session');
        setCurrentTime(sessionLength * 60);
        setSessionLength(25);
        setBreakLength(5);
        setIsAlerting(false);   
      };

    const handleCloseAlert = () => {
        setIsAlerting(false);
        setAlertMessage('');
    }


    const adjustLength = (type: 'session' | 'break', adjustment: number) => {
        if (type === 'session') {
            setSessionLength(prev => Math.max(1, Math.min(prev + adjustment, 60)));
            if (currentMode === 'session' && !isRunning) {
                setCurrentTime(sessionLength + adjustment * 60);
            }
        } else {
            setBreakLength(prev => Math.max(1, Math.min(prev + adjustment, 30)));
            if (currentMode === 'break' && !isRunning) {
                setCurrentTime(breakLength + adjustment * 60);
        }                                                               }
    }
return (
    <div className="max-w-md mx-auto mt-8 p-4 bg-white rounded-lg shadow-lg pomodoro-timer">
      {isAlerting && 
        <Alert message={alertMessage} onClose={handleCloseAlert} />
      }
      <TimerDisplay time={currentTime} node={currentMode} />
      <Controls
        isRunning={isRunning}
        onStartPause={handleStartStop}
        onReset={handleReset}
      />
      <div className="mt-6 grid grid-cols-2 gap-4">
        <LengthSetting 
        title="Session Length"
        length={sessionLength}
        onIncrease={() => adjustLength('session', 1)}
        onDecrease={() => adjustLength('session', -1)}
        isDisabled={isRunning}
        />
        <LengthSetting 
        title="Break Length"
        length={breakLength}
        onIncrease={() => adjustLength('break', 1)}
        onDecrease={() => adjustLength('break', -1)}
        isDisabled={isRunning}
        />
      </div>
      
    </div>
  );
};
  
export default PomodoroTimer;