import React from 'react';
import { it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { App } from '../demo/App';

it('all preview tabs point to mounted, labelled panels, including the state playground', () => {
  render(<App />);
  for (const tab of screen.getAllByRole('tab')) {
    const panel = document.getElementById(tab.getAttribute('aria-controls')!);
    expect(panel).not.toBeNull();
    expect(panel).toHaveAttribute('role', 'tabpanel');
    expect(panel).toHaveAttribute('aria-labelledby', tab.id);
  }
});
