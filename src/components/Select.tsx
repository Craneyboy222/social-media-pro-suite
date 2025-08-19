import React from 'react';

interface SelectProps {
  id: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLSelectElement>) => void;
  options: { label: string; value: string }[];
  ariaLabel: string;
}

const Select: React.FC<SelectProps> = ({ id, value, onChange, options, ariaLabel }) => (
  <select
    id={id}
    value={value}
    onChange={onChange}
    aria-label={ariaLabel}
    className="border rounded p-2 w-full"
  >
    {options.map(option => (
      <option key={option.value} value={option.value}>
        {option.label}
      </option>
    ))}
  </select>
);

export default Select;