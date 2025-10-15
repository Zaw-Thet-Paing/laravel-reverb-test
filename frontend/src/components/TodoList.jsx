// components/TodoList.jsx
import React, { useState, useEffect } from 'react';
import echo from '../utils/echo';
import axios from 'axios';

const TodoList = () => {
    const [tasks, setTasks] = useState([]);
    const [newTask, setNewTask] = useState('');

    // Fetch initial tasks
    useEffect(() => {
        const fetchTasks = async () => {
            const response = await axios.get('http://127.0.0.1:8000/api/tasks');
            setTasks(response.data);
        };
        fetchTasks();
    }, []);
    
    useEffect(() => {
        // echo.channel('tasks')
        //     .listen('.TaskAdded', (e) => {
        //         // e.task ဆိုတဲ့ property ရှိမရှိ စစ်ဆေးပါ
        //         console.log('Real-time event received:', e);
        //         setTasks(current => [...current, e.task]);
        //     });

        // return () => {
        //     echo.leaveChannel('tasks');
        // };
        const ch = echo.channel('tasks');
        ch.subscribed(() => console.log('[Echo] subscribed to tasks'));
        ch.error((err) => console.log('[Echo] channel error:', err));
        ch.listen('.TaskAdded', (e) => {
            console.log('[Echo] TaskAdded payload:', e);
            if (!e?.task) console.log('[Echo] WARN: payload has no task key', e);
            setTasks((current) => [...current, e.task]);
        });
        return () => echo.leave('tasks');
    }, []);

    // Add new task
    const addTask = async (e) => {
        e.preventDefault();
        if (!newTask.trim()) return;

        await axios.post('http://127.0.0.1:8000/api/tasks', { name: newTask });
        setNewTask('');
    };

    return (
        <div>
            <form onSubmit={addTask}>
                <input
                    type="text"
                    value={newTask}
                    onChange={(e) => setNewTask(e.target.value)}
                    placeholder="Add new task..."
                />
                <button type="submit">Add Task</button>
            </form>

            <ul>
                {tasks.map(task => (
                    <li key={task.id}>{task.name}</li>
                ))}
            </ul>
        </div>
    );
};

export default TodoList;