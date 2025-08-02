import { create } from 'zustand';
import { devtools, persist } from 'zustand/middleware';
import type { Todo, TodoStore } from '../types/todo';

export const useTodoStore = create<TodoStore>()(
    devtools(
        persist(
            (set) => ({
                todos: [],

                addTodo: (text: string) => {
                    if (text.trim().length === 0) return;
                    
                    const newTodo: Todo = {
                        id: crypto.randomUUID(),
                        text: text.trim(),
                        completed: false,
                        createdAt: new Date(),
                    };
                
                    set(
                        (state) => ({todos: [...state.todos, newTodo],}),
                        false,
                        'addTodo'
                    );
                },

                toggleTodo: (id: string) => {
                    set(
                        (state) => ({
                            todos: state.todos.map((todo) =>
                                todo.id === id ? { ...todo, completed: !todo.completed } : todo
                            ),
                        }),
                        false,
                        'toggleTodo'
                    );
                },

                removeTodo: (id: string) => {
                    set(
                        (state) => ({
                            todos: state.todos.filter((todo) => todo.id !== id),
                        }),
                        false,
                        'removeTodo'
                    );
                },

                clearCompleted: () => {
                    set(
                        (state) => ({
                            todos: state.todos.filter((todo) => !todo.completed),
                        }),
                        false,
                        'clearCompleted'
                    );
                },
            }),
            {
                name: 'todo-storage',
            }
        ),
        {
            name: 'todo-store',
        }
    )
);