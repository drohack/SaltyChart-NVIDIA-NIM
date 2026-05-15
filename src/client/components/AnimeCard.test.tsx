import React from 'react';
import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { AnimeCard } from './AnimeCard';
import type { Anime } from '../types';

const mockAnime: Anime = {
  id: 1,
  title: {
    romaji: 'Test Anime',
    english: 'Test Anime English',
    native: 'テストアニメ',
  },
  coverImage: {
    large: 'https://example.com/large.jpg',
    medium: 'https://example.com/medium.jpg',
  },
  description: 'This is a test description',
  episodes: 12,
  season: 'spring',
  seasonYear: 2024,
  averageScore: 85,
  genres: ['Action', 'Adventure'],
}

describe('AnimeCard', () => {
  it('renders anime information correctly', () => {
    render(<AnimeCard anime={mockAnime} />)

    expect(screen.getByText('Test Anime English')).toBeInTheDocument()
    expect(screen.getByText('85%')).toBeInTheDocument()
    expect(screen.getByText('12 eps')).toBeInTheDocument()
  })

  it('displays romaji title when english title is not available', () => {
    const animeWithoutEnglish = {
      ...mockAnime,
      title: { ...mockAnime.title, english: null },
    }

    render(<AnimeCard anime={animeWithoutEnglish} />)

    expect(screen.getByText('Test Anime')).toBeInTheDocument()
  })

  it('calls onAddToList when add button is clicked', () => {
    const onAddToList = vi.fn()
    render(<AnimeCard anime={mockAnime} onAddToList={onAddToList} />)

    fireEvent.click(screen.getByText('+ Add'))

    expect(onAddToList).toHaveBeenCalledWith(1)
  })
})
