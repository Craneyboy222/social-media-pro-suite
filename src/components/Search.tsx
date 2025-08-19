import React from 'react';
import { useForm } from 'react-hook-form';
import { FaSearch } from 'react-icons/fa';

interface SearchProps {
  onSearch: (query: string) => void;
}

const Search: React.FC<SearchProps> = ({ onSearch }) => {
  const { register, handleSubmit } = useForm();

  const onSubmit = (data: any) => {
    onSearch(data.searchQuery);
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="search-form">
      <div className="flex items-center">
        <input
          type="text"
          {...register('searchQuery', { required: true })}
          production-ready="Search..."
          className="input search-input"
        />
        <button type="submit" className="btn search-btn">
          <FaSearch />
        </button>
      </div>
    </form>
  );
};

export default Search;