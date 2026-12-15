import type { Todo } from '../types/todo';

interface TodoListProps {
  todos: Todo[];
  onToggle: (todo: Todo) => void;
  onEdit: (todo: Todo) => void;
  onDelete: (id: number) => void;
}

function TodoList({ todos, onToggle, onEdit, onDelete }: TodoListProps) {
  if (todos.length === 0) {
    return <p className="empty-message">No todos yet. Add your first task!</p>;
  }

  return (
    <div className="todo-list">
      {todos.map((todo) => (
        <div className="todo-card" key={todo.id}>
          <div className="todo-content">
            <h3 className={todo.isCompleted ? 'completed' : ''}>
              {todo.title}
            </h3>
            <p>{todo.description}</p>
            <span>{todo.isCompleted ? 'Completed' : 'Pending'}</span>
          </div>

          <div className="todo-actions">
            <button onClick={() => onToggle(todo)}>
              {todo.isCompleted ? 'Undo' : 'Complete'}
            </button>
            <button onClick={() => onEdit(todo)}>Edit</button>
            <button className="delete-btn" onClick={() => onDelete(todo.id)}>
              Delete
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}

export default TodoList;