// `Task` shows what a task item has.
export interface Task {
  id: number;
  title: string;
  completed: boolean;
}

// `TaskListProps` shows what the child gets.
export interface TaskListProps {
  tasks: Task[];
  onToggleTask: (taskId: number) => void;
}
