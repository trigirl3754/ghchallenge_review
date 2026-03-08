import React from 'react';
import Button from './Button';

interface LengthSettingProps {
  title: string;
  length: number;
  onIncrease: () => void;
  onDecrease: () => void;
  isDisabled: boolean;
}

const LengthSetting: React.FC<LengthSettingProps> = ({ title, length, onIncrease, onDecrease, isDisabled }) => 
{
  return (
    <div className="length-setting">
      <h2 className="text-xl font-bold mb-3">{title}</h2>
      <div className="flex justify-center space-x-2 items-center">
        <Button onClick={onDecrease} disabled={isDisabled} variant = "default">-</Button>
        <span>{length}</span>
        <Button onClick={onIncrease} disabled={isDisabled} variant = "default">+</Button>
      </div>
    </div>
  );
};

export default LengthSetting;
  
