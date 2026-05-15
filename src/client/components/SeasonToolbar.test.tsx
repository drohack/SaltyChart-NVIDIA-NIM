import React from 'react';
import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { SeasonToolbar } from './SeasonToolbar';

describe('SeasonToolbar', () => {
  const defaultProps = {
    currentSeason: 'spring',
    currentYear: 2024,
    onSeasonChange: vi.fn(),
  }

  it('renders all season buttons', () => {
    render(<SeasonToolbar {...defaultProps} />)

    expect(screen.getByText('winter')).toBeInTheDocument()
    expect(screen.getByText('spring')).toBeInTheDocument()
    expect(screen.getByText('summer')).toBeInTheDocument()
    expect(screen.getByText('fall')).toBeInTheDocument()
  })

  it('highlights current season', () => {
    render(<SeasonToolbar {...defaultProps} />)

    const springButton = screen.getByText('spring')
    expect(springButton).toHaveClass('bg-blue-500')
  })

  it('calls onSeasonChange when season button is clicked', () => {
    const onSeasonChange = vi.fn()
    render(<SeasonToolbar {...defaultProps} onSeasonChange={onSeasonChange} />)

    const summerButton = screen.getByText('summer')
    summerButton.click()

    expect(onSeasonChange).toHaveBeenCalledWith('summer', 2024)
  })

  it('displays year selector with current year', () => {
    render(<SeasonToolbar {...defaultProps} />)

    const yearSelect = screen.getByRole('combobox')
    expect(yearSelect).toBeInTheDocument()
    expect(yearSelect).toHaveValue('2024')
  })

  it('calls onSeasonChange when year is changed', () => {
    const onSeasonChange = vi.fn()
    render(<SeasonToolbar {...defaultProps} onSeasonChange={onSeasonChange} />)

    const yearSelect = screen.getByRole('combobox')
    fireEvent.change(yearSelect, { target: { value: '2025' } })

    expect(onSeasonChange).toHaveBeenCalledWith('spring', 2025)
  })
})
