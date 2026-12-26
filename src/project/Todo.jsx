import './Todo.css';
import date from '../components/date';
import { useState } from 'react';
export const Todo = () => {
    const [input, setInput] = useState('')
    const [task, setTask] = useState([])
    const [showInputForm, setShowInputForm] = useState(false);
    const handleSave = () => {
        const trimmed = input.trim()
        if (!trimmed) return;
        const isDuplicate = task.includes(trimmed);
        if (isDuplicate) {
            alert('task already exists')
            return
        }
        setTask([...task, trimmed])
        setInput('');
        setShowInputForm(false);
    }
    const handleDelete = (taskToDelete) => {
        setTask(task.filter((task) => task !== taskToDelete))
    }
    return (
        <section className="container">
            <header className="head">
                <Date />
                <h2 id='heading'>TO DO LIST</h2>
            </header>
            <section className="main">
                <div className='display'>
                    <ul>{task.map((task, index) => (
                        <li key={index}>
                            <span style={{ flex: 1 }}>{task}</span>
                            <button className="delete-btn" onClick={() => handleDelete(task)}>Delete</button>
                        </li>
                    ))
                    }
                    </ul>
                </div>
                <div className="add">
                    <button id='fill' type="button" onClick={() => setShowInputForm(prev => !prev)}>+</button>
                </div>
                {showInputForm && (
                    <div className="input-form">
                        <input value={input} id='tasks' type="text" placeholder="ADD YOUR TASK....." onChange={(e) => setInput(e.target.value)} onKeyDown={(e) => {
                            if (e.key === 'Enter') {
                                handleSave();
                            }
                        }} />
                        <button id='save' onClick={handleSave} onKeyDown={(e) => {
                            if (e.key === 'Enter') {
                                handleSave();
                            }
                        }} type="submit">SAVE</button>
                    </div>
                )}
            </section>
        </section>
    );
}
