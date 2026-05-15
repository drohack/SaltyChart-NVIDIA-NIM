import React from 'react';
import { FilterOptions } from '../types';

interface FilterToggleProps {
  filters: FilterOptions;
  onFilterChange: (filters: FilterOptions) => void;
}

export function FilterToggle({ filters, onFilterChange }: FilterToggleProps) {
  const toggleFilter = (key: keyof FilterOptions) => {
    onFilterChange({
      ...filters,
      [key]: !filters[key],
    });
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-4 mb-6 flex flex-wrap gap-6">
      <label className="flex items-center gap-2 cursor-pointer">
        <input
          type="checkbox"
          checked={filters.show18Plus}
          onChange={() => toggleFilter('show18Plus')}
          className="w-4 h-4 text-blue-500 rounded focus:ring-blue-500"
        />
        <span className="text-gray-700">Show 18+</span>
      </label>

      <label className="flex items-center gap-2 cursor-pointer">
        <input
          type="checkbox"
          checked={filters.hideSequels}
          onChange={() => toggleFilter('hideSequels')}
          className="w-4 h-4 text-blue-500 rounded focus:ring-blue-500"
        />
        <span className="text-gray-700">Hide Sequels</span>
      </label>

      <label className="flex items-center gap-2 cursor-pointer">
        <input
          type="checkbox"
          checked={filters.hideInList}
          onChange={() => toggleFilter('hideInList')}
          className="w-4 h-4 text-blue-500 rounded focus:ring-blue-500"
        />
        <span className="text-gray-700">Hide In List</span>
      </label>
    </div>
  );
}
