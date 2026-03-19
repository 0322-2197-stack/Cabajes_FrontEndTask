import { useCallback, useEffect, useMemo, useState } from 'react';
import TaskList from './components/TaskList';
import type { Task } from './types';

// Main app component for task management
const App = () => {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [newTaskTitle, setNewTaskTitle] = useState<string>('');
  const [isLoading, setIsLoading] = useState<boolean>(true);

  // Load initial tasks on mount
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

  // Toggle task completion status
  const handleToggleTask = useCallback((taskId: number) => {
    setTasks((previousTasks) =>
      previousTasks.map((task) =>
        task.id === taskId ? { ...task, completed: !task.completed } : task
      )
    );
  }, []);

  // Add new task to list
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

  // Count completed tasks
  const completedTasksCount = useMemo(
    () => tasks.filter((task) => task.completed).length,
    [tasks]
  );

  return (
    <div className="min-h-screen" style={{ backgroundColor: '#FFFFFF' }}>
      {/* Header */}
      <div className="border-b" style={{ borderColor: '#BOBEC5' }}>
        <main className="max-w-4xl mx-auto px-6 py-12">
          <header>
            <h1 className="text-6xl font-bold tracking-tight" style={{ color: '#333333' }}>
              Task Manager
            </h1>
            <p className="text-base mt-4" style={{ color: '#607D8B' }}>
              Stay organized and track your progress
            </p>
          </header>
        </main>
      </div>

      {/* Main Content */}
      <main className="max-w-4xl mx-auto px-6 py-12">
        {/* Input Section */}
        <section className="mb-12 p-6 rounded-xl" style={{ 
          backgroundColor: '#FFEBEE',
          border: '1px solid #BOBEC5'
        }}>
          <h2 className="text-lg font-semibold mb-4" style={{ color: '#333333' }}>Add a New Task</h2>
          <div className="flex gap-3">
            <input
              type="text"
              value={newTaskTitle}
              onChange={(event) => setNewTaskTitle(event.target.value)}
              onKeyPress={(event) => event.key === 'Enter' && handleAddTask()}
              placeholder="What do you need to accomplish?"
              aria-label="Task title"
              className="flex-1 px-4 py-3 rounded-lg text-sm focus:outline-none transition-all"
              style={{
                backgroundColor: '#FFFFFF',
                borderColor: '#BOBEC5',
                color: '#333333',
                border: '2px solid #BOBEC5'
              }}
              onFocus={(e) => (e.currentTarget.style.borderColor = '#607D8B')}
              onBlur={(e) => (e.currentTarget.style.borderColor = '#BOBEC5')}
            />
            <button 
              type="button" 
              onClick={handleAddTask}
              className="px-6 py-3 rounded-lg font-semibold text-sm transition-all duration-200"
              style={{
                backgroundColor: '#607D8B',
                color: '#FFFFFF'
              }}
              onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = '#4F6375')}
              onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = '#607D8B')}
            >
              Add Task
            </button>
          </div>
        </section>

        {/* Stats */}
        <div className="grid grid-cols-2 gap-4 mb-8">
          <div className="p-4 rounded-lg" style={{ 
            backgroundColor: '#FFFFFF',
            border: `2px solid #BOBEC5`
          }}>
            <p className="text-3xl font-bold" style={{ color: '#607D8B' }}>{completedTasksCount}</p>
            <p className="text-sm" style={{ color: '#BOBEC5' }}>Completed</p>
          </div>
          <div className="p-4 rounded-lg" style={{ 
            backgroundColor: '#FFFFFF',
            border: `2px solid #BOBEC5`
          }}>
            <p className="text-3xl font-bold" style={{ color: '#333333' }}>{tasks.length}</p>
            <p className="text-sm" style={{ color: '#BOBEC5' }}>Total Tasks</p>
          </div>
        </div>

        {/* Tasks Section */}
        <section>
          <h2 className="text-lg font-semibold mb-6" style={{ color: '#333333' }}>Your Tasks</h2>
          {isLoading ? (
            <div className="text-center py-8">
              <p className="text-sm" style={{ color: '#BOBEC5' }}>Loading your tasks...</p>
            </div>
          ) : (
            <TaskList tasks={tasks} onToggleTask={handleToggleTask} />
          )}
        </section>
      </main>
    </div>
  );
};

export default App;
