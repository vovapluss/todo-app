import { render, screen } from '@testing-library/react';
import App from './App';

test('renders learn react link', () => {
  render(<App tasks={[]} />);
  const linkElement = screen.getByText(/TodoMatic/i);
  expect(linkElement).toBeInTheDocument();
});