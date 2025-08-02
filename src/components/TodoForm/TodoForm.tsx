import React, {useState} from 'react';
import { useAddTodo } from '../../hooks/useTodoStore';
import styles from './TodoForm.module.css';

export const TodoForm = () => {
    const [inputValue, setInputValue] = useState('');
    const addTodo = useAddTodo();

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();

        if(inputValue.trim()) {
            addTodo(inputValue);
            setInputValue('');
        }
    }

    return (
        <form onSubmit={handleSubmit} className={styles.form}>
            <input 
                type="text" 
                value={inputValue}
                onChange={ e => setInputValue(e.target.value) }
                placeholder='What needs to be done?'
                className={styles.input}
                autoFocus
            />
            <button
                type='submit'
                className={styles.button}
            >
                Add Todo
            </button>
        </form>
    )
}