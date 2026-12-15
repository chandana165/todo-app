
import { useEffect, useState } from 'react';
import type { Todo } from './types/todo';
import TodoForm from './components/TodoForm';
import TodoList from './components/TodoList';
import { getTodos, createTodo, updateTodo, deleteTodo } from './services/todoService';
import './App.css';

function App() {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const loadTodos = async () => {
    try {
      setError('');
      const data = await getTodos();
      setTodos(data);
    } catch {
      setError('Unable to load tasks. Check your backend connection.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    let ignore = false;

    const fetchTodos = async () => {
      try {
        const data = await getTodos();
        if (!ignore) {
          setTodos(data);
          setError('');
        }
      } catch {
        if (!ignore) {
          setError('Unable to load tasks. Check your backend connection.');
        }
      } finally {
        if (!ignore) {
          setLoading(false);
        }
      }
    };

    fetchTodos();

    return () => {
      ignore = true;
    };
  }, []);

  const handleAdd = async (title: string, description: string) => {
    try {
      await createTodo({ title, description });
      await loadTodos();
    } catch {
      setError('Unable to create task.');
    }
  };

  const handleToggle = async (todo: Todo) => {
    try {
      await updateTodo(todo.id, { isCompleted: !todo.isCompleted });
      await loadTodos();
    } catch {
      setError('Unable to update task.');
    }
  };

  const handleEdit = async (todo: Todo) => {
    const title = window.prompt('Enter new title:', todo.title);
    if (title === null || !title.trim()) return;

    try {
      await updateTodo(todo.id, { title: title.trim() });
      await loadTodos();
    } catch {
      setError('Unable to edit task.');
    }
  };

  const handleDelete = async (id: number) => {
    if (!window.confirm('Are you sure you want to delete this task?')) return;

    try {
      await deleteTodo(id);
      await loadTodos();
    } catch {
      setError('Unable to delete task.');
    }
  };

  const completed = todos.filter((todo) => todo.isCompleted).length;

  return (
    <main className="app-container">
      <header>
        <h1>Todo Manager</h1>
        <p>Organize your day, one task at a time.</p>
      </header>

      <section className="stats">
        <div>Total Tasks: {todos.length}</div>
        <div>Completed: {completed}</div>
        <div>Pending: {todos.length - completed}</div>
      </section>

      <TodoForm onAdd={handleAdd} />

      {error && <p className="error-message">{error}</p>}

      {loading ? (
        <p>Loading tasks...</p>
      ) : (
        <TodoList
          todos={todos}
          onToggle={handleToggle}
          onEdit={handleEdit}
          onDelete={handleDelete}
        />
      )}
    </main>
  );
}

export default App;
