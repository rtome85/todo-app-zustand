import { useTodoStore as useStore } from "../store/todoStore";

//Only export custom hooks, not the store directly 
export const useTodos = () => useStore( state => state.todos );
export const useAddTodo = () => useStore( state => state.addTodo );
export const useToggleTodo = () => useStore( state => state.toggleTodo );
export const useRemoveTodo = () => useStore( state => state.removeTodo );
export const useClearCompleted = () => useStore( state => state.clearCompleted );

//Computed values 
export const useCompletedCount = () => useStore( state => state.todos.filter( todo => todo.completed ).length );

export const useActiveCount = () => useStore( state => state.todos.filter( todo => !todo.completed).length ); 