import type { TaskListProps } from '../types';

// Display list of tasks with checkboxes and complete buttons
const TaskList = ({ tasks, onToggleTask }: TaskListProps) => {
  return (
    <section className="space-y-4">
      {tasks.length === 0 ? (
        <div className="text-center py-12 rounded-lg" style={{ backgroundColor: '#FFEBEE' }}>
          <p className="text-sm" style={{ color: '#607D8B' }}>No tasks yet. Add your first task to get started.</p>
        </div>
      ) : (
        <div className="space-y-3">
          {tasks.map((task) => (
            <div
              key={task.id}
              className="flex items-center gap-4 p-4 rounded-lg transition-all duration-200"
              style={{
                backgroundColor: task.completed ? '#F5F5F5' : '#FFFFFF',
                border: `2px solid #BOBEC5`,
                boxShadow: '0 2px 4px rgba(51, 51, 51, 0.05)'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.boxShadow = '0 4px 12px rgba(51, 51, 51, 0.1)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.boxShadow = '0 2px 4px rgba(51, 51, 51, 0.05)';
              }}
            >
              <input
                type="checkbox"
                checked={task.completed}
                onChange={() => onToggleTask(task.id)}
                aria-label={`Mark "${task.title}" as ${task.completed ? 'active' : 'complete'}`}
                className="w-6 h-6 rounded cursor-pointer flex-shrink-0"
                style={{
                  accentColor: '#607D8B'
                }}
              />
              <span
                className="flex-1 break-words font-medium"
                style={{
                  color: task.completed ? '#BOBEC5' : '#333333',
                  textDecoration: task.completed ? 'line-through' : 'none',
                  fontSize: '1rem',
                  opacity: task.completed ? 0.6 : 1
                }}
              >
                {task.title}
              </span>
              <button
                type="button"
                onClick={() => onToggleTask(task.id)}
                className="px-4 py-2 rounded text-sm font-medium transition-all duration-200"
                style={{
                  backgroundColor: task.completed ? '#FFFFFF' : '#607D8B',
                  color: task.completed ? '#607D8B' : '#FFFFFF',
                  border: `1.5px solid #607D8B`
                }}
                onMouseEnter={(e) => {
                  if (!task.completed) {
                    e.currentTarget.style.backgroundColor = '#4F6375';
                  }
                }}
                onMouseLeave={(e) => {
                  if (!task.completed) {
                    e.currentTarget.style.backgroundColor = '#607D8B';
                  }
                }}
              >
                {task.completed ? 'Undo' : 'Complete'}
              </button>
            </div>
          ))}
        </div>
      )}
    </section>
  );
};

export default TaskList;
