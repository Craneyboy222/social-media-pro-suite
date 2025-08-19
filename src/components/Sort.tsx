import React from 'react';

interface SortProps {
  options: { value: string; label: string }[];
  onSort: (value: string) => void;
}

const Sort: React.FC<SortProps> = ({ options, onSort }) => {
  const handleChange = (event: React.ChangeEvent<HTMLSelectElement>) => {
    onSort(event.target.value);
  };

  return (
    <select onChange={handleChange} className="sort-select">
      {options.map(option => (
        <option key={option.value} value={option.value}>
          {option.label}
        </option>
      ))}
    </select>
  );
};

export default Sort;