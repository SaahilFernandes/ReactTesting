import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import TodoApp from './TodoApp';

describe('TodoApp component', () => {
  test('renders the input and add button', () => {
    render(<TodoApp />);
    const inputElement = screen.getByPlaceholderText(/new todo/i);
    const addButton = screen.getByRole('button', { name: /add/i });

    expect(inputElement).toBeInTheDocument();
    expect(addButton).toBeInTheDocument();
  });

  test('adding a todo updates the list', async () => {
    const user = userEvent.setup();
    render(<TodoApp />);
    
    const inputElement = screen.getByPlaceholderText(/new todo/i);
    const addButton = screen.getByRole('button', { name: /add/i });

    await user.type(inputElement, 'Learn RTL');
    await user.click(addButton);
    
    const todoItem = screen.getByText(/learn rtl/i);
    expect(todoItem).toBeInTheDocument();
  });

  test('deleting removes a todo from the list', async () => {
    const user = userEvent.setup();
    render(<TodoApp />);

    // First, add a todo
    const inputElement = screen.getByPlaceholderText(/new todo/i);
    const addButton = screen.getByRole('button', { name: /add/i });
    await user.type(inputElement, 'Write tests');
    await user.click(addButton);

    // Check that the todo is there
    const todoItem = screen.getByText(/write tests/i);
    expect(todoItem).toBeInTheDocument();
    
    // Find the delete button associated with the todo and click it
    const deleteButton = screen.getByRole('button', { name: /delete/i });
    await user.click(deleteButton);
    
    // The todo item should no longer be in the document
    expect(todoItem).not.toBeInTheDocument();
  });
});