import { render, screen } from '@testing-library/react';
import './i18n';
import App from './App';

test('renders the home page with navigation and hero', async () => {
  render(<App />);

  expect(await screen.findByRole('heading', { level: 1, name: /Bezpieczne IT/i })).toBeInTheDocument();
  expect(screen.getByRole('navigation', { name: /nawigacja główna/i })).toBeInTheDocument();
  expect(screen.getByRole('link', { name: /^Skontaktuj się$/i })).toHaveAttribute('href', '/contact');
});
