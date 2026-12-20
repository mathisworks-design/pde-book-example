import { render, screen } from '@testing-library/react';
import App from './App';
import { TaskService } from './services/taskService';

describe('App', () => {
  afterEach(() => {
    jest.restoreAllMocks();
  });

  test('shows the number of open tasks', async () => {
    jest.spyOn(TaskService, 'fetchTasks').mockResolvedValue([
      { id: '1', text: 'Open task', completed: false },
      { id: '2', text: 'Completed task', completed: true },
      { id: '3', text: 'Another open task', completed: false },
    ]);

    render(<App />);

    expect(
      await screen.findByRole('heading', { name: 'Tasks (2)' })
    ).toBeInTheDocument();
  });

  test('shows no count when there are no open tasks', async () => {
    jest.spyOn(TaskService, 'fetchTasks').mockResolvedValue([
      { id: '1', text: 'Completed task', completed: true },
    ]);

    render(<App />);

    await screen.findByText('Completed task');

    expect(
      screen.getByRole('heading', { name: 'Tasks' })
    ).toBeInTheDocument();
  });
});
