import React from 'react';

interface RadioProps {
  id: string;
  name: string;
  value: string;
  checked: boolean;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  ariaLabel: string;
}

const Radio: React.FC<RadioProps> = ({ id, name, value, checked, onChange, ariaLabel }) => (
  <input
    id={id}
    name={name}
    type="radio"
    value={value}
    checked={checked}
    onChange={onChange}
    aria-label={ariaLabel}
    className="mr-2"
  />
);

export default Radio;