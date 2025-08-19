import React from 'react';
import { useForm } from 'react-hook-form';

interface FilterProps {
  options: string[];
  onFilter: (selectedOptions: string[]) => void;
}

const Filter: React.FC<FilterProps> = ({ options, onFilter }) => {
  const { register, handleSubmit } = useForm();

  const onSubmit = (data: any) => {
    const selectedOptions = options.filter(option => data[option]);
    onFilter(selectedOptions);
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="filter-form">
      {options.map(option => (
        <div key={option} className="filter-option">
          <label>
            <input type="checkbox" {...register(option)} /> {option}
          </label>
        </div>
      ))}
      <button type="submit" className="btn filter-btn">Apply</button>
    </form>
  );
};

export default Filter;