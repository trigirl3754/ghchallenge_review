import React from "react";


interface TimerDisplayProps {
  time: number;
  node: 'session' | 'break';
}

const TimerDisplay: React.FC<TimerDisplayProps> = ({ time, node }) => {
    const minutes = Math.floor(time / 60).toString().padStart(2, '0');
    const seconds = (time % 60).toString().padStart(2, '0');
  
  return (
    <div className="text-center">
      <h1 className = "text-4xl text-gray-800 font-bold sb-5">
        {node}
      </h1>
      <p className = "text-6xl text-gray-800 mb-5">
        {`${minutes}:${seconds}`}</p>
      
    </div>
  );
};

export default TimerDisplay;