import React, { useState } from 'react';
import Stepper from './Stepper';

interface WizardProps {
  steps: { title: string; content: React.ReactNode }[];
  onComplete: () => void;
}

const Wizard: React.FC<WizardProps> = ({ steps, onComplete }) => {
  const [currentStep, setCurrentStep] = useState(0);

  const nextStep = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep((prevStep) => prevStep + 1);
    } else {
      onComplete();
    }
  };

  const prevStep = () => {
    if (currentStep > 0) {
      setCurrentStep((prevStep) => prevStep - 1);
    }
  };

  return (
    <div>
      <Stepper steps={steps} currentStep={currentStep} onStepChange={setCurrentStep} />
      <div className="flex justify-between mt-4">
        <button onClick={prevStep} disabled={currentStep === 0} className="px-4 py-2 bg-gray-300 rounded">Back</button>
        <button onClick={nextStep} className="px-4 py-2 bg-blue-500 text-white rounded">{currentStep === steps.length - 1 ? 'Finish' : 'Next'}</button>
      </div>
    </div>
  );
};

export default Wizard;
