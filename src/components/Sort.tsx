import React from 'react';

interface SortProps {
  options: string[];
  selected: string;
  onSortChange: (selected: string) => void;
}

const Sort: React.FC<SortProps> = ({ options, selected, onSortChange }) => {
  return (
    <div className="sort">
      <select
        value={selected}
        onChange={e => onSortChange(e.target.value)}
        aria-label="Sort"
        className="sort-select"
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

export default Sort;