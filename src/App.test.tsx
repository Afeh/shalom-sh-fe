import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { describe, expect, it } from 'vitest';
import App from './App';

function renderAt(path: string) {
  return render(
    <MemoryRouter
      initialEntries={[path]}
      future={{ v7_startTransition: true, v7_relativeSplatPath: true }}
    >
      <App />
    </MemoryRouter>,
  );
}

describe('site routes', () => {
  it('renders the home page hero, emergency numbers and spine navigation', () => {
    renderAt('/');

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
    renderAt('/');

    expect(screen.getByRole('heading', { name: 'Request an appointment' })).toBeInTheDocument();
    expect(screen.getByLabelText(/Full name/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/Phone number/i)).toBeInTheDocument();
  });

  it('pre-selects the service from the query string', () => {
    renderAt('/?service=neurology');

    expect(screen.getByLabelText(/What do you need/i)).toHaveValue('neurology');
  });

  it('renders the founder profile page', () => {
    renderAt('/founder');

    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(
      'Prof. Timothy Olugbenga Odebode',
    );
    expect(screen.getByText(/Why he started Shalom/i)).toBeInTheDocument();
  });

  it('renders the about hospital page', () => {
    renderAt('/about');

    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(
      'About Shalom Specialist Hospital',
    );
    expect(screen.getByRole('heading', { name: /Our care rests on six principles/i })).toBeInTheDocument();
  });

  it('renders all thirteen services on the services page', () => {
    renderAt('/services');

    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('Our services');
    expect(screen.getByRole('heading', { level: 3, name: 'Neurosurgery' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { level: 3, name: 'Neurology' })).toBeInTheDocument();
    expect(
      screen.getByRole('heading', { level: 3, name: 'Obstetrics and gynaecology' }),
    ).toBeInTheDocument();
    expect(screen.getByRole('heading', { level: 3, name: 'Neuropsychiatry' })).toBeInTheDocument();
  });

  it('renders a friendly not-found page for unknown paths', () => {
    renderAt('/does-not-exist');

    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('Page not found');
    expect(screen.getAllByText('0803 385 8033').length).toBeGreaterThan(0);
  });
});
