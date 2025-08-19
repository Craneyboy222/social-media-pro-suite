import React from 'react';

interface Step {
  title: string;
  content: React.ReactNode;
}

interface StepperProps {
  steps: Step[];
  currentStep: number;
  onStepChange: (step: number) => void;
}

const Stepper: React.FC<StepperProps> = ({ steps, currentStep, onStepChange }) => {
  return (
    <div className="flex flex-col">
      <div className="flex justify-between mb-4">
        {steps.map((step, index) => (
          <button key={index} onClick={() => onStepChange(index)} className={`px-4 py-2 rounded-full ${index === currentStep ? 'bg-blue-500 text-white' : 'bg-gray-200 text-gray-700'}`} aria-current={index === currentStep ? 'step' : undefined}>
            {step.title}
          </button>
        ))}
      </div>
      <div className="p-4 border rounded">
        {steps[currentStep].content}
      </div>
    </div>
  );
};

export default Stepper;
