
import React from 'react';
import { CircularProgress } from '@mui/material';

interface LoadingProps {
  message?: string;
}

const Loading: React.FC<LoadingProps> = ({ message = 'Loading...' }) => {
  return (
    <div className="flex justify-center items-center h-full w-full">
      <CircularProgress />
      <span className="ml-2 text-gray-600" aria-live="polite">{message}</span>
    </div>
  );
};

export default Loading;
