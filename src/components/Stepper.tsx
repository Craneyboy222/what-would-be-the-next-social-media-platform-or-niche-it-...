import React from 'react';

interface StepperProps {
  steps: string[];
  currentStep: number;
}

const Stepper: React.FC<StepperProps> = ({ steps, currentStep }) => {
  return (
    <nav aria-label="Progress">
      <ol className="flex items-center">
        {steps.map((step, index) => (
          <li key={step} className={`relative ${index !== steps.length - 1 ? 'pr-8 sm:pr-20' : ''}`}> 
            <div className="flex items-center">
              <div className={`relative flex items-center justify-center w-12 h-12 rounded-full ${index <= currentStep ? 'bg-indigo-600' : 'bg-gray-300'}`}> 
                <span className="text-white">{index + 1}</span>
              </div>
              {index !== steps.length - 1 && (
                <div className="absolute flex-grow w-full border-t border-gray-300" aria-hidden="true"></div>
              )}
            </div>
            <div className="mt-2">
              <p className="text-xs text-center text-gray-500">{step}</p>
            </div>
          </li>
        ))}
      </ol>
    </nav>
  );
};

export default Stepper;