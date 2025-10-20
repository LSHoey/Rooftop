import React from 'react';
import { Filter } from 'lucide-react';
import { FilterState } from '../types';

interface FilterBarProps {
  filter: FilterState;
  onFilterChange: (filter: FilterState) => void;
}

export const FilterBar = ({ filter, onFilterChange }: FilterBarProps) => {
  const filters: FilterState[] = ['all', 'todo', 'in_progress', 'done', 'blocked'];

  const getLabel = (state: FilterState): string => {
    if (state === 'all') return 'All';
    return state.replace('_', ' ').toUpperCase();
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-4 mb-6">
      <div className="flex items-center gap-2 flex-wrap">
        <Filter className="w-5 h-5 text-slate-600" />
        <span className="font-semibold text-slate-700">Filter:</span>
        {filters.map(state => (
          <button
            key={state}
            onClick={() => onFilterChange(state)}
            className={`px-4 py-2 rounded-lg font-medium transition-colors ${
              filter === state
                ? 'bg-slate-800 text-white'
                : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
            }`}
          >
            {getLabel(state)}
          </button>
        ))}
      </div>
    </div>
  );
};