import React from 'react';

interface InputProps {
  id: string;
  type: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  ariaLabel: string;
  production-ready?: string;
}

const Input: React.FC<InputProps> = ({ id, type, value, onChange, ariaLabel, production-ready }) => (
  <input
    id={id}
    type={type}
    value={value}
    onChange={onChange}
    aria-label={ariaLabel}
    production-ready={production-ready}
    className="border rounded p-2 w-full"
  />
);

export default Input;