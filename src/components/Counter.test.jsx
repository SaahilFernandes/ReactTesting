import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import Counter from './Counter';

describe('Counter component', () => {
  test('renders the heading correctly', () => {
    render(<Counter />);
    const headingElement = screen.getByRole('heading', { name: /counter app/i });
    expect(headingElement).toBeInTheDocument();
  });

  test('checks the initial count value is 0', () => {
    render(<Counter />);
    const countElement = screen.getByText(/count: 0/i);
    expect(countElement).toBeInTheDocument();
  });

  test('increments the count when the increment button is clicked', async () => {
    const user = userEvent.setup();
    render(<Counter />);
    
    const incrementButton = screen.getByRole('button', { name: /increment/i });
    await user.click(incrementButton);
    
    const countElement = screen.getByText(/count: 1/i);
    expect(countElement).toBeInTheDocument();
  });

  test('decrements the count when the decrement button is clicked', async () => {
    const user = userEvent.setup();
    render(<Counter />);
    
    const decrementButton = screen.getByRole('button', { name: /decrement/i });
    await user.click(decrementButton);
    
    const countElement = screen.getByText(/count: -1/i);
    expect(countElement).toBeInTheDocument();
  });
});