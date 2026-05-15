import React, { useState, useEffect } from 'react';
import { SeasonToolbar } from '../components/SeasonToolbar';
import { FilterToggle } from '../components/FilterToggle';
import { AnimeCard } from '../components/AnimeCard';
import { Anime, FilterOptions } from '../types';

export function HomePage() {
  const [season, setSeason] = useState('spring');
  const [year, setYear] = useState(new Date().getFullYear()); // Default to current year
  const [animeList, setAnimeList] = useState<Anime[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [fetchError, setFetchError] = useState<string | null>(null);
  const [filters, setFilters] = useState<FilterOptions>({
    show18Plus: false,
    hideSequels: false,
    hideInList: false,
  });

  useEffect(() => {
    const fetchSeason = async () => {
      setLoading(true);
      setError(null);
      setFetchError(null);
      try {
        const apiUrl = `/api/season/${season}/${year}`;
        console.log('Fetching:', apiUrl);
        const response = await fetch(apiUrl);
        const data = await response.json();

        console.log('Response:', response.status, data);

        if (!response.ok) {
          throw new Error(data.error || 'Failed to fetch season data');
        }

        // Backend returns 'media' array
        const anime = (data.media || data.anime || []) as Anime[];
        setAnimeList(anime);

        if (anime.length === 0) {
          setFetchError('No anime found for this season.');
        }
      } catch (err) {
        console.error('Fetch error:', err);
        setError(err instanceof Error ? err.message : 'Unknown error');
      } finally {
        setLoading(false);
      }
    };

    fetchSeason();
  }, [season, year]);

  const handleSeasonChange = (newSeason: string, newYear: number) => {
    setSeason(newSeason);
    setYear(newYear);
  };

  const filteredAnime = animeList.filter((_anime) => {
    if (!filters.show18Plus) {
      // TODO: Filter out 18+ content when we have that field
    }
    return true;
  });

  return (
    <div className="container mx-auto px-4 py-6">
      <h1 className="text-3xl font-bold mb-6">Seasonal Anime</h1>
      <SeasonToolbar
        currentSeason={season}
        currentYear={year}
        onSeasonChange={handleSeasonChange}
      />
      <FilterToggle filters={filters} onFilterChange={setFilters} />

      {loading && (
        <div className="text-center py-12">
          <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-blue-500"></div>
        </div>
      )}

      {error && (
        <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
          <p className="font-semibold">Error loading data</p>
          <p className="text-sm">{error}</p>
        </div>
      )}

      {fetchError && (
        <p className="text-center text-gray-500 py-12">{fetchError}</p>
      )}

      {!loading && !error && !fetchError && (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {filteredAnime.map((anime) => (
            <AnimeCard key={anime.id} anime={anime} />
          ))}
        </div>
      )}
    </div>
  );
}
