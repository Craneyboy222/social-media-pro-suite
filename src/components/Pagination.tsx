import React from 'react';
import { ChevronLeftIcon, ChevronRightIcon } from '@heroicons/react/solid';
import classNames from 'classnames';

type PaginationProps = {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
};

const Pagination: React.FC<PaginationProps> = ({ currentPage, totalPages, onPageChange }) => {
  const isFirstPage = currentPage === 1;
  const isLastPage = currentPage === totalPages;

  const handlePageChange = (page: number) => {
    if (page < 1 || page > totalPages) return;
    onPageChange(page);
  };

  return (
    <nav aria-label="Pagination" className="flex items-center justify-center mt-4">
      <button
        onClick={() => handlePageChange(currentPage - 1)}
        disabled={isFirstPage}
        className={classNames(
          'inline-flex items-center px-4 py-2 border border-gray-300 bg-white text-sm font-medium rounded-md',
          {'opacity-50 cursor-not-allowed': isFirstPage}
        )}
        aria-label="Previous Page"
      >
        <ChevronLeftIcon className="w-5 h-5" />
      </button>
      <span className="mx-2">
        Page {currentPage} of {totalPages}
      </span>
      <button
        onClick={() => handlePageChange(currentPage + 1)}
        disabled={isLastPage}
        className={classNames(
          'inline-flex items-center px-4 py-2 border border-gray-300 bg-white text-sm font-medium rounded-md',
          {'opacity-50 cursor-not-allowed': isLastPage}
        )}
        aria-label="Next Page"
      >
        <ChevronRightIcon className="w-5 h-5" />
      </button>
    </nav>
  );
};

export default Pagination;
