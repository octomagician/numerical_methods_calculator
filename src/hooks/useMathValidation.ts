{/*personalized hook for save current eq state and validate it with a regex*/}

import { useState } from 'react';

export const useMathValidation = (initialValue: string) => {
  const [equation, setEquation] = useState<string>(initialValue);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const handleEquationChange = (value: string) => {

    const regex = /^[x0-9+\-*/^().\s|a-z]*$/i;

    if (value === "" || regex.test(value)) {
      setEquation(value);
      setErrorMessage(null);
    } else {
      setErrorMessage("Only use 'x', numbers and/or operators (+, -, *, /, ^).");
    }
  };

  return {
    equation,
    errorMessage,
    setEquation: handleEquationChange
  };
};