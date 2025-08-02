import {TodoItem} from "../TodoItem/TodoItem";
import { useTodos, useCompletedCount, useClearCompleted } from "../../hooks/useTodoStore";
import styles from './TodoList.module.css';

export const TodoList = () => {

    const todos = useTodos();
    const clearCompleted = useClearCompleted();
    const completedCount = useCompletedCount();

    if(todos.length === 0){
        return(
            <div className={styles.emptyState}>
                <p>No todos yet. Add your first task above!</p>
            </div>
        )
    }

    return (
        <div className={styles.container}>
            <ul className={styles.list}>  
                {todos.map( todo => (
                    <TodoItem key={todo.id} todo={todo} />
                ))}
            </ul>

            {completedCount > 0 && (
                <div className={styles.actions}>
                    <button onClick={clearCompleted} className={styles.clearButton}>
                        Clear {completedCount} completed {completedCount === 1 ? 'task' : 'tasks'}
                    </button>
                </div>
            )
            }
        </div>
    )
}