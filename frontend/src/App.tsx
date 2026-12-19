import { useEffect, useState } from 'react';
import type { FormEvent } from 'react';
import type { Todo } from './types/todo';
import type { AuthUser } from './services/authService';
import { login, register, setAccessToken } from './services/authService';
import TodoForm from './components/TodoForm';
import TodoList from './components/TodoList';
import { getTodos, createTodo, updateTodo, deleteTodo } from './services/todoService';
import './App.css';

function App() {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [authMode, setAuthMode] = useState<'login' | 'register'>('login');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [authError, setAuthError] = useState('');
  const [authLoading, setAuthLoading] = useState(false);
  const [todos, setTodos] = useState<Todo[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const loadTodos = async () => {
    try {
      setError('');
      setTodos(await getTodos());
    } catch {
      setError('Unable to load tasks. Please log in again.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (user) {
      setLoading(true);
      void loadTodos();
    } else {
      setTodos([]);
    }
  }, [user]);

  const handleAuth = async (event: FormEvent) => {
    event.preventDefault();
    setAuthError('');
    setAuthLoading(true);
    try {
      if (authMode === 'register') {
        await register({ name: name.trim(), email: email.trim(), password });
        setAuthMode('login');
        setPassword('');
        setAuthError('Registration successful. Please log in.');
      } else {
        const loggedInUser = await login({ email: email.trim(), password });
        setUser(loggedInUser);
        setPassword('');
      }
    } catch (err: any) {
      setAuthError(err?.response?.data?.message ?? 'Unable to authenticate. Please try again.');
    } finally {
      setAuthLoading(false);
    }
  };

  const logout = () => {
    setAccessToken(null);
    setUser(null);
    setPassword('');
    setEmail('');
  };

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

  if (!user) {
    return (
      <main className="app-container auth-container">
        <header>
          <h1>Todo Manager</h1>
          <p>{authMode === 'login' ? 'Welcome back. Please log in.' : 'Create your account to get started.'}</p>
        </header>
        <form className="todo-form" onSubmit={handleAuth}>
          {authMode === 'register' && (
            <input placeholder="Name" value={name} onChange={(e) => setName(e.target.value)} maxLength={100} required />
          )}
          <input type="email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} required />
          <input type="password" placeholder="Password (minimum 12 characters)" value={password} onChange={(e) => setPassword(e.target.value)} minLength={authMode === 'register' ? 12 : 1} maxLength={72} required />
          <button type="submit" disabled={authLoading}>{authLoading ? 'Please wait...' : authMode === 'login' ? 'Login' : 'Register'}</button>
        </form>
        {authError && <p className="error-message">{authError}</p>}
        <p className="auth-switch">
          {authMode === 'login' ? "Don't have an account? " : 'Already registered? '}
          <button type="button" onClick={() => { setAuthMode(authMode === 'login' ? 'register' : 'login'); setAuthError(''); }}>
            {authMode === 'login' ? 'Register' : 'Login'}
          </button>
        </p>
      </main>
    );
  }

  const completed = todos.filter((todo) => todo.isCompleted).length;

  return (
    <main className="app-container">
      <header>
        <h1>Todo Manager</h1>
        <p>Welcome, {user.name} ({user.role})</p>
        <button type="button" onClick={logout}>Logout</button>
      </header>
      <section className="stats">
        <div>Total Tasks: {todos.length}</div>
        <div>Completed: {completed}</div>
        <div>Pending: {todos.length - completed}</div>
      </section>
      <TodoForm onAdd={handleAdd} />
      {error && <p className="error-message">{error}</p>}
      {loading ? <p>Loading tasks...</p> : (
        <TodoList todos={todos} onToggle={handleToggle} onEdit={handleEdit} onDelete={handleDelete} />
      )}
    </main>
  );
}

export default App;
