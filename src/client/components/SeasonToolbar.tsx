import React, { useState } from 'react';

interface SeasonToolbarProps {
  currentSeason: string;
  currentYear: number;
  onSeasonChange: (season: string, year: number) => void;
}

const SEASONS = ['winter', 'spring', 'summer', 'fall'];
const CURRENT_YEAR = new Date().getFullYear();
const YEARS = Array.from({ length: 10 }, (_, i) => CURRENT_YEAR - 5 + i);

export function SeasonToolbar({ currentSeason, currentYear, onSeasonChange }: SeasonToolbarProps) {
  const [searchQuery, setSearchQuery] = useState('');

  const handleSeasonChange = (season: string) => {
    onSeasonChange(season, currentYear);
  };

  const handleYearChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    onSeasonChange(currentSeason, parseInt(e.target.value));
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    // TODO: Implement search functionality
    console.log('Search:', searchQuery);
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-4 mb-6">
      <div className="flex flex-wrap gap-4 items-center justify-between">
        {/* Season Buttons */}
        <div className="flex gap-2">
          {SEASONS.map((season) => (
            <button
              key={season}
              onClick={() => handleSeasonChange(season)}
              className={`px-4 py-2 rounded capitalize transition-colors ${
                currentSeason === season
                  ? 'bg-blue-500 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              {season}
            </button>
          ))}
        </div>

        {/* Year Selector */}
        <select
          value={currentYear}
          onChange={handleYearChange}
          className="border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
          {YEARS.map((year) => (
            <option key={year} value={year}>
              {year}
            </option>
          ))}
        </select>

        {/* Search */}
        <form onSubmit={handleSearch} className="flex gap-2">
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search anime..."
            className="border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <button
            type="submit"
            className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 transition-colors"
          >
            Search
          </button>
        </form>
      </div>
    </div>
  );
}
