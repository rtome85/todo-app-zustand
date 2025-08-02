import { useTodoStore } from "../store/todoStore";

//Only export custom hooks, not the store directly 
export const useTodos = () => useTodoStore( state => state.todos );
export const useAddTodo = () => useTodoStore( state => state.addTodo );
export const useToggleTodo = () => useTodoStore( state => state.toggleTodo );
export const useRemoveTodo = () => useTodoStore( state => state.removeTodo );
export const useClearCompleted = () => useTodoStore( state => state.clearCompleted );

//Computed values 
export const useCompletedCount = () => useTodoStore( state => state.todos.filter( todo => todo.completed ).length );

export const useActiveCount = () => useTodoStore( state => state.todos.filter( todo => !todo.completed).length ); 