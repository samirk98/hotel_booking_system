import React from 'react';
import { useBooking } from '../context/BookingContext';

const StepIndicator = () => {
  const { currentStep, setCurrentStep, validateStep1 } = useBooking();

  const steps = [
    { number: 1, label: 'Trip Configuration' },
    { number: 2, label: 'Daily Customization' },
    { number: 3, label: 'Summary & Payment' }
  ];

  const handleStepClick = (stepNumber) => {
    if (stepNumber < currentStep) {
      setCurrentStep(stepNumber);
    } else if (stepNumber === 2 && currentStep === 1) {
      const error = validateStep1();
      if (!error) {
        setCurrentStep(2);
      }
    } else if (stepNumber === 3 && currentStep === 2) {
      setCurrentStep(3);
    }
  };

  return (
    <div className="stepper-container">
      <div className="stepper">
        {steps.map((s, idx) => {
          const isCompleted = s.number < currentStep;
          const isActive = s.number === currentStep;
          return (
            <React.Fragment key={s.number}>
              <div 
                className={`step-item ${isActive ? 'active' : ''} ${isCompleted ? 'completed' : ''}`}
                onClick={() => handleStepClick(s.number)}
              >
                <div className="step-badge">
                  {isCompleted ? (
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                      <polyline points="20 6 9 17 4 12"></polyline>
                    </svg>
                  ) : s.number}
                </div>
                <span className="step-label">{s.label}</span>
              </div>
              {idx < steps.length - 1 && (
                <div className={`step-line ${isCompleted ? 'completed' : ''}`} />
              )}
            </React.Fragment>
          );
        })}
      </div>
    </div>
  );
};

export default StepIndicator;
