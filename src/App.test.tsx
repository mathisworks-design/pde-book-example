import { render, screen, within } from '@testing-library/react';
import App from './App';
import { TaskService } from './services/taskService';

describe('App', () => {
  afterEach(() => {
    jest.restoreAllMocks();
  });

  test('shows task counts in the summary and a plain Tasks heading', async () => {
    jest.spyOn(TaskService, 'fetchTasks').mockResolvedValue([
      { id: '1', text: 'Open task', completed: false },
      { id: '2', text: 'Completed task', completed: true },
      { id: '3', text: 'Another open task', completed: false },
    ]);

    render(<App />);

    const summary = await screen.findByRole('group', { name: 'Task summary' });

    expect(within(summary).getByText('3')).toBeInTheDocument();
    expect(within(summary).getByText('2')).toBeInTheDocument();
    expect(within(summary).getByText('1')).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Tasks' })).toBeInTheDocument();
  });

  test('shows zero open tasks when all tasks are complete', async () => {
    jest.spyOn(TaskService, 'fetchTasks').mockResolvedValue([
      { id: '1', text: 'Completed task', completed: true },
    ]);

    render(<App />);

    const summary = await screen.findByRole('group', { name: 'Task summary' });

    expect(within(summary).getByText('0')).toBeInTheDocument();
    expect(within(summary).getAllByText('1')).toHaveLength(2);
    expect(screen.getByRole('heading', { name: 'Tasks' })).toBeInTheDocument();
  });

  test('shows zero counts when there are no tasks', async () => {
    jest.spyOn(TaskService, 'fetchTasks').mockResolvedValue([]);

    render(<App />);

    const summary = await screen.findByRole('group', { name: 'Task summary' });

    expect(within(summary).getAllByText('0')).toHaveLength(3);
    expect(screen.getByRole('heading', { name: 'Tasks' })).toBeInTheDocument();
  });
});
