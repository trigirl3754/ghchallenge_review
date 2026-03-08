//This is the main component for the Pomodoro Timer. It contains the timer logic and the UI for the timer.
//It uses useState, useEffect, useRef, and useCallback
//It imports TimerDisplay, Controls, LengthSetting, and Alert.
//The states include sessionLength, breakLength, currentMode, preModeRef,currentTime, isRunning, and isAlerting.
//The default session length is 25 minutes and the default break length is 5 minutes with a default mode 'session'.
//The component has a startTimer function that starts the timer.

"use client";
import React, { useState, useEffect, useRef, useCallback } from "react";
import TimerDisplay from "./TimerDisplay";
import Controls from "./Controls";
import LengthSetting from "./LengthSetting";
import Alert from "./Alert";

const DEFAULT_SESSION_LENGTH = 25; // in minutes
const DEFAULT_BREAK_LENGTH = 5; // in minutes

const PomodoroTimer: React.FC = () => {
  const [sessionLength, setSessionLength] = useState(DEFAULT_SESSION_LENGTH);
  const [breakLength, setBreakLength] = useState(DEFAULT_BREAK_LENGTH);
  const [currentMode, setCurrentMode] = useState<"session" | "break">(
    "session",
  );
  const [currentTime, setCurrentTime] = useState(DEFAULT_SESSION_LENGTH * 60);
  const [isRunning, setIsRunning] = useState(false);
  const [isAlerting, setIsAlerting] = useState(false);
  const [alertMessage, setAlertMessage] = useState("");
  const preModeRef = useRef<"session" | "break">("session");

  useEffect(() => {
    if (!isRunning) return;

    const switchMode = () => {
      const nextMode = currentMode === "session" ? "break" : "session";
      const nextTime =
        (nextMode === "session" ? sessionLength : breakLength) * 60;
      setCurrentMode(nextMode);
      setCurrentTime(nextTime);
    };

    const interval = setInterval(() => {
      setCurrentTime((prevTime) => {
        if (prevTime <= 0) {
          const previousMode = preModeRef.current;
          setAlertMessage(
            previousMode === "session"
              ? "Time for a break."
              : "Break complete! Time to get back to work.",
          );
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
    setCurrentMode("session");
    setCurrentTime(DEFAULT_SESSION_LENGTH * 60);
    setSessionLength(DEFAULT_SESSION_LENGTH);
    setBreakLength(DEFAULT_BREAK_LENGTH);
    setIsAlerting(false);
  };

  const handleCloseAlert = () => {
    setIsAlerting(false);
    setAlertMessage("");
  };

  const adjustLength = useCallback(
    (type: "session" | "break", adjustment: number) => {
      const isSession = type === "session";
      const max = isSession ? 60 : 30;
      const setter = isSession ? setSessionLength : setBreakLength;
      const length = isSession ? sessionLength : breakLength;

      setter((prev) => Math.max(1, Math.min(prev + adjustment, max)));

      if (currentMode === type && !isRunning) {
        setCurrentTime((length + adjustment) * 60);
      }
    },
    [currentMode, isRunning, sessionLength, breakLength],
  );
  return (
    <div className="max-w-md mx-auto mt-8 p-4 bg-white rounded-lg shadow-lg pomodoro-timer">
      {isAlerting && (
        <Alert message={alertMessage} onClose={handleCloseAlert} />
      )}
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
          onIncrease={() => adjustLength("session", 1)}
          onDecrease={() => adjustLength("session", -1)}
          isDisabled={isRunning}
        />
        <LengthSetting
          title="Break Length"
          length={breakLength}
          onIncrease={() => adjustLength("break", 1)}
          onDecrease={() => adjustLength("break", -1)}
          isDisabled={isRunning}
        />
      </div>
    </div>
  );
};

export default PomodoroTimer;
