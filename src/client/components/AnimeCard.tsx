import React from 'react';
import { Anime } from '../types';

interface AnimeCardProps {
  anime: Anime;
  onAddToList?: (animeId: number) => void;
}

export function AnimeCard({ anime, onAddToList }: AnimeCardProps) {
  const title = anime.title.english || anime.title.romaji;
  const coverImage = anime.coverImage.large;

  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow">
      <div className="relative">
        <img
          src={coverImage}
          alt={title}
          className="w-full h-64 object-cover"
          loading="lazy"
        />
        {anime.averageScore && (
          <div className="absolute top-2 right-2 bg-green-500 text-white px-2 py-1 rounded text-sm font-bold">
            {anime.averageScore}%
          </div>
        )}
      </div>
      <div className="p-4">
        <h3 className="font-semibold text-lg mb-2 line-clamp-2">{title}</h3>
        {anime.description && (
          <p className="text-gray-600 text-sm mb-3 line-clamp-3">
            {anime.description.replace(/<[^>]*>/g, '').slice(0, 100)}...
          </p>
        )}
        <div className="flex flex-wrap gap-2 mb-3">
          {anime.genres.slice(0, 3).map((genre) => (
            <span
              key={genre}
              className="text-xs bg-gray-100 text-gray-700 px-2 py-1 rounded"
            >
              {genre}
            </span>
          ))}
        </div>
        <div className="flex justify-between items-center text-sm text-gray-500">
          <span>{anime.episodes ? `${anime.episodes} eps` : 'TBA'}</span>
          {onAddToList && (
            <button
              onClick={() => onAddToList(anime.id)}
              className="bg-blue-500 text-white px-3 py-1 rounded hover:bg-blue-600 transition-colors"
            >
              + Add
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
