import React from 'react';
import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { FilterToggle } from './FilterToggle';
import type { FilterOptions } from '../types';

describe('FilterToggle', () => {
  const defaultFilters: FilterOptions = {
    show18Plus: false,
    hideSequels: false,
    hideInList: false,
  }

  it('renders all filter options', () => {
    render(<FilterToggle filters={defaultFilters} onFilterChange={() => {}} />)

    expect(screen.getByText('Show 18+')).toBeInTheDocument()
    expect(screen.getByText('Hide Sequels')).toBeInTheDocument()
    expect(screen.getByText('Hide In List')).toBeInTheDocument()
  })

  it('shows correct initial state of checkboxes', () => {
    render(<FilterToggle filters={defaultFilters} onFilterChange={() => {}} />)

    expect(screen.getByLabelText('Show 18+')).not.toBeChecked()
    expect(screen.getByLabelText('Hide Sequels')).not.toBeChecked()
    expect(screen.getByLabelText('Hide In List')).not.toBeChecked()
  })

  it('calls onFilterChange when filter is toggled', () => {
    const onFilterChange = vi.fn()
    render(<FilterToggle filters={defaultFilters} onFilterChange={onFilterChange} />)

    const show18PlusCheckbox = screen.getByLabelText('Show 18+')
    fireEvent.click(show18PlusCheckbox)

    expect(onFilterChange).toHaveBeenCalledWith({
      ...defaultFilters,
      show18Plus: true,
    })
  })

  it('toggles hideSequels filter', () => {
    const onFilterChange = vi.fn()
    render(<FilterToggle filters={defaultFilters} onFilterChange={onFilterChange} />)

    const hideSequelsCheckbox = screen.getByLabelText('Hide Sequels')
    fireEvent.click(hideSequelsCheckbox)

    expect(onFilterChange).toHaveBeenCalledWith({
      ...defaultFilters,
      hideSequels: true,
    })
  })

  it('toggles hideInList filter', () => {
    const onFilterChange = vi.fn()
    render(<FilterToggle filters={defaultFilters} onFilterChange={onFilterChange} />)

    const hideInListCheckbox = screen.getByLabelText('Hide In List')
    fireEvent.click(hideInListCheckbox)

    expect(onFilterChange).toHaveBeenCalledWith({
      ...defaultFilters,
      hideInList: true,
    })
  })
})
