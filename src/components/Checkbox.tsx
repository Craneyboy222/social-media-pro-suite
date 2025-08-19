import React from 'react';

interface CheckboxProps {
  id: string;
  checked: boolean;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  ariaLabel: string;
}

const Checkbox: React.FC<CheckboxProps> = ({ id, checked, onChange, ariaLabel }) => (
  <input
    id={id}
    type="checkbox"
    checked={checked}
    onChange={onChange}
    aria-label={ariaLabel}
    className="mr-2"
  />
);

export default Checkbox;