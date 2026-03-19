import type { TaskListProps } from '../types';

const TaskList = ({ tasks, onToggleTask }: TaskListProps) => {
  return (
    <section className="panel task-list-panel">
      <h2>Tasks</h2>
      {tasks.length === 0 ? (
        <p className="empty-message">No tasks yet. Add your first one.</p>
      ) : (
        <ul className="task-list">
          {tasks.map((task) => (
            <li key={task.id} className="task-item">
              <span className={task.completed ? 'task-title completed' : 'task-title'}>{task.title}</span>
              <button
                type="button"
                className="toggle-button"
                // This function comes from the parent and updates it.
                onClick={() => onToggleTask(task.id)}
              >
                {task.completed ? 'Mark Active' : 'Mark Complete'}
              </button>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
};

export default TaskList;
