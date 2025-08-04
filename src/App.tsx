import React from 'react';
import { TodoForm } from './components/TodoForm/TodoForm';
import { TodoList } from './components/TodoList/TodoList';
import { useActiveCount, useCompletedCount } from './hooks/useTodoStore';
import './App.css';

const App = () => {
  const activeCount = useActiveCount();
  const completedCount = useCompletedCount();
  
  return (
    <div className="app">
      <header className="app-header">
        <h1>Todo App with Zustand</h1>
        <div className="stats">
          <span>{activeCount} active</span>
          <span>{completedCount} completed</span>
        </div>
      </header>
      <main className="app-main">
        <TodoForm />
        <TodoList />
      </main>
    </div>
  );
}

export default App;