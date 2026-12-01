import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import App from './App';

describe('landing page', () => {
  it('renders the hero, the emergency numbers and the spine navigation', () => {
    render(<App />);

    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(
      'Shalom Specialist Hospital and Neurosurgical Center',
    );
    expect(
      screen.getByRole('heading', { level: 2, name: /Specialist hospital care in Ibadan/i }),
    ).toBeInTheDocument();

    expect(screen.getAllByText('0803 385 8033').length).toBeGreaterThan(0);
    expect(screen.getAllByRole('navigation', { name: 'Page sections' }).length).toBeGreaterThan(0);
  });

  it('keeps the appointment form reachable and labelled', () => {
    render(<App />);

    expect(screen.getByRole('heading', { name: 'Request an appointment' })).toBeInTheDocument();
    expect(screen.getByLabelText(/Full name/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/Phone number/i)).toBeInTheDocument();
  });
});
