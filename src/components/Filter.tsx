import React from 'react';

interface FilterProps {
  options: string[];
  selected: string;
  onFilterChange: (selected: string) => void;
}

const Filter: React.FC<FilterProps> = ({ options, selected, onFilterChange }) => {
  return (
    <div className="filter">
      <select
        value={selected}
        onChange={e => onFilterChange(e.target.value)}
        aria-label="Filter"
        className="filter-select"
      >
        {options.map(option => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>
    </div>
  );
};

export default Filter;