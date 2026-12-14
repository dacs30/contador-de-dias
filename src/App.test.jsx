import { render, screen } from '@testing-library/react';
import App from './App';

test('renders the days counter', () => {
  render(<App />);
  expect(screen.getByText(/days counter/i)).toBeInTheDocument();
});
