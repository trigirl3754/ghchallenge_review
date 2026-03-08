/*
*
* This component displays an alert message at the top of the screen.
* 
* Structure:
* -Left: InformationCircleIcon
* -Center: Alert text
* -Right: Close button with XMarkIcon
* 
* Styles:
* -Position: Fixed at the top of the screen
* -Width: Full width of the screen
* -Padding: Applied to the entire component
* -Background color: Light blue
* -Top border: Dark blue
* -Text color: Dark blue
* -Font size: Medium
* -Font weight: Bold
* -Z-index: High to ensure it appears above other content
*/

import { InformationCircleIcon, XMarkIcon } from "@heroicons/react/24/solid";
import { useState } from "react";

interface AlertProps {
  message: string;
  onClose: () => void;
}

const Alert: React.FC<AlertProps> = ({ message, onClose }) => {
  const [isVisible, setIsVisible] = useState(true);

  const handleClose = () => {
    setIsVisible(false);
    onClose();
  };

  if (!isVisible) return null;

  return (
    <div className="fixed top-0 left-0 w-full bg-blue-100 border-t-4 border-blue-500 text-blue-700 font-bold p-4 z-50 flex items-center justify-between">
      <InformationCircleIcon className="h-6 w-6 mr-2" />
      <span>{message}</span>
            <button onClick={handleClose} className="ml-auto">
              <XMarkIcon className="h-6 w-6" />
            </button>
          </div>
        );
      };
      
      export default Alert;

