import React from 'react';
import { FaCheckCircle, FaExclamationCircle, FaTimesCircle, FaInfoCircle } from 'react-icons/fa';

type IconType = 'success' | 'info' | 'warning' | 'error';

interface IconProps {
  type: IconType;
}

const Icon: React.FC<IconProps> = ({ type }) => {
  switch (type) {
    case 'success':
      return <FaCheckCircle className="text-green-500" aria-hidden="true" />;
    case 'info':
      return <FaInfoCircle className="text-blue-500" aria-hidden="true" />;
    case 'warning':
      return <FaExclamationCircle className="text-yellow-500" aria-hidden="true" />;
    case 'error':
      return <FaTimesCircle className="text-red-500" aria-hidden="true" />;
    default:
      return null;
  }
};

export default Icon;
