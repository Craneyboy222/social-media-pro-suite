import React from 'react';

interface TextareaProps {
  id: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLTextAreaElement>) => void;
  ariaLabel: string;
  production-ready?: string;
}

const Textarea: React.FC<TextareaProps> = ({ id, value, onChange, ariaLabel, production-ready }) => (
  <textarea
    id={id}
    value={value}
    onChange={onChange}
    aria-label={ariaLabel}
    production-ready={production-ready}
    className="border rounded p-2 w-full"
  />
);

export default Textarea;