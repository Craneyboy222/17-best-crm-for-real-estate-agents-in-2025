import React, { useState } from 'react';
import Stepper from './Stepper';

interface WizardProps {
  steps: string[];
  children: React.ReactNode[];
}

const Wizard: React.FC<WizardProps> = ({ steps, children }) => {
  const [currentStep, setCurrentStep] = useState(0);

  const isLastStep = currentStep === steps.length - 1;

  const next = () => {
    setCurrentStep((prevStep) => Math.min(prevStep + 1, steps.length - 1));
  };

  const back = () => {
    setCurrentStep((prevStep) => Math.max(prevStep - 1, 0));
  };

  return (
    <div className="wizard">
      <Stepper
        steps={steps.map((label, index) => ({
          label,
          isActive: index === currentStep,
          isCompleted: index < currentStep,
        }))}
        currentStep={currentStep}
      />
      <div className="mt-6">
        {children[currentStep]}
      </div>
      <div className="mt-4 flex justify-between">
        <button 
          onClick={back} 
          disabled={currentStep === 0} 
          className="bg-gray-300 p-2 rounded"
        >
          Back
        </button>
        <button 
          onClick={next} 
          disabled={isLastStep} 
          className="bg-blue-500 text-white p-2 rounded"
        >
          {isLastStep ? 'Finish' : 'Next'}
        </button>
      </div>
    </div>
  );
};

export default Wizard;