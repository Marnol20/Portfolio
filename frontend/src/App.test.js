import { render, screen } from '@testing-library/react';
import App from './App';

test('renders the frontend and checks the backend status', () => {
  render(<App />);
  expect(screen.getByText(/react frontend/i)).toBeInTheDocument();
  expect(screen.getByText(/backend status/i)).toBeInTheDocument();
});
