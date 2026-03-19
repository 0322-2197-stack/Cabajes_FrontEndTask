import { useCallback, useEffect, useMemo, useState } from 'react';
import TaskList from './components/TaskList';
import type { Task } from './types';

const App = () => {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [newTaskTitle, setNewTaskTitle] = useState<string>('');
  const [isLoading, setIsLoading] = useState<boolean>(true);

  // useEffect runs once when the page opens.
  // We fake loading data and save tasks.
  useEffect(() => {
    const timeoutId = window.setTimeout(() => {
      const fetchedTasks: Task[] = [
        { id: 1, title: 'Review pull request', completed: false },
        { id: 2, title: 'Plan sprint tasks', completed: true },
      ];

      setTasks(fetchedTasks);
      setIsLoading(false);
    }, 700);

    return () => window.clearTimeout(timeoutId);
  }, []);

  // useCallback keeps this function the same.
  // We use `...` to make new data when state updates.
  const handleToggleTask = useCallback((taskId: number) => {
    setTasks((previousTasks) =>
      previousTasks.map((task) =>
        task.id === taskId ? { ...task, completed: !task.completed } : task
      )
    );
  }, []);

  const handleAddTask = useCallback(() => {
    const trimmedTitle = newTaskTitle.trim();

    if (!trimmedTitle) {
      return;
    }

    setTasks((previousTasks) => {
      const nextId = previousTasks.length > 0
        ? Math.max(...previousTasks.map((task) => task.id)) + 1
        : 1;

      const taskToAdd: Task = {
        id: nextId,
        title: trimmedTitle,
        completed: false,
      };

      return [...previousTasks, taskToAdd];
    });

    setNewTaskTitle('');
  }, [newTaskTitle]);

  const completedTasksCount = useMemo(
    () => tasks.filter((task) => task.completed).length,
    [tasks]
  );

  return (
    <main className="dashboard">
      <header className="panel header-panel">
        <h1>Task Manager Dashboard</h1>
        <p>
          Completed <strong>{completedTasksCount}</strong> of <strong>{tasks.length}</strong> tasks
        </p>
      </header>

      <section className="panel controls-panel">
        <h2>Add Task</h2>
        <div className="controls-row">
          <input
            type="text"
            value={newTaskTitle}
            onChange={(event) => setNewTaskTitle(event.target.value)}
            placeholder="Enter task title"
            aria-label="Task title"
          />
          <button type="button" onClick={handleAddTask}>
            Add Task
          </button>
        </div>
      </section>

      {isLoading ? (
        <section className="panel loading-panel">Loading tasks...</section>
      ) : (
        <TaskList tasks={tasks} onToggleTask={handleToggleTask} />
      )}
    </main>
  );
};

export default App;
