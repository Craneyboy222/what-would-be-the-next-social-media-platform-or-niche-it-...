import React, { useState } from 'react';

interface WizardProps {
  steps: React.ReactNode[];
  onComplete: () => void;
}

const Wizard: React.FC<WizardProps> = ({ steps, onComplete }) => {
  const [currentStep, setCurrentStep] = useState(0);

  const handleNext = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      onComplete();
    }
  };

  const handlePrevious = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  return (
    <div className="wizard">
      <div className="wizard-steps">
        {steps[currentStep]}
      </div>
      <div className="wizard-controls mt-4 flex justify-between">
        <button className="btn btn-secondary" onClick={handlePrevious} disabled={currentStep === 0}>Back</button>
        <button className="btn btn-primary" onClick={handleNext}>{currentStep === steps.length - 1 ? 'Finish' : 'Next'}</button>
      </div>
    </div>
  );
};

export default Wizard;