import React from 'react';

interface Step {
  label: string;
  isActive: boolean;
  isCompleted: boolean;
}

interface StepperProps {
  steps: Step[];
  currentStep: number;
}

const Stepper: React.FC<StepperProps> = ({ steps, currentStep }) => {
  return (
    <nav aria-label="Progress">
      <ol className="flex items-center">
        {steps.map((step, index) => (
          <li key={index} className="relative">
            <div className={
              `flex items-center ${index < steps.length - 1 ? 'w-full' : ''}`
            }>
              <span
                className={`w-6 h-6 flex items-center justify-center rounded-full
                  ${step.isCompleted ? 'bg-green-500' : 'bg-gray-300'}
                  ${step.isActive ? 'ring-2 ring-green-500' : ''}`}
              >
                <span className="text-white text-sm">{index + 1}</span>
              </span>
              {index < steps.length - 1 && (
                <div className="flex-1 border-t-2 border-gray-300"></div>
              )}
            </div>
            <div className="text-xs text-center mt-2">{step.label}</div>
          </li>
        ))}
      </ol>
    </nav>
  );
};

export default Stepper;