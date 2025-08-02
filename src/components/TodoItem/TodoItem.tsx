import type { Todo } from "../../types/todo";
import { useToggleTodo, useRemoveTodo } from "../../hooks/useTodoStore";   
import styles from './TodoItem.module.css';

interface TodoItemProps {
    todo: Todo;
}

export const TodoItem = ({todo} : TodoItemProps) => {

    const toggleTodo = useToggleTodo();
    const removeTodo = useRemoveTodo();

    return (
    <li className={`${styles.item} ${todo.completed ? styles.completed : ''}`}>
        <label className={styles.label}>
            <input
                type="checkbox"
                checked={todo.completed}
                onChange={() => toggleTodo(todo.id)}
                className={styles.checkbox}
            />
            <span className={styles.text}>{todo.text}</span>
        </label>
        <button
            onClick={() => removeTodo(todo.id)}
            className={styles.removeButton}
            aria-label={`Remove ${todo.text}`}
        >
        ×
        </button>
    </li>
    );
};