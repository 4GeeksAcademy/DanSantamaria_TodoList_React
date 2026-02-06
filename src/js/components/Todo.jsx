import React, { useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faTrash, faCheckDouble } from "@fortawesome/free-solid-svg-icons";

const Todo = () => {
    const [tasks, setTasks] = useState([]);
    const [inputValue, setInputValue] = useState("");

    const handleSubmit = (e) => {
        e.preventDefault();
        if (inputValue.trim() === "") return;
        setTasks([
            ...tasks,
            { title: inputValue, done: false, id: Math.random() + Date.now() }
        ]);
        setInputValue("");
    };

    const deleteTask = (id) => {
        setTasks(tasks.filter(task => task.id !== id));
    };

    return (
        <div className="formContainer">
            <h1>
                <FontAwesomeIcon icon={faCheckDouble} />{" "}
                TODO LIST
            </h1>
            <form onSubmit={handleSubmit}>
                <input
                    type="text"
                    placeholder="Add Item"
                    className="Todo"
                    value={inputValue}
                    onChange={(e) => setInputValue(e.target.value)}
                />
            </form>

            {tasks.length === 0 ? (
                <p>No tasks, please add a new one</p>
            ) : (
                <ul>
                    {tasks.map((task) => (
                        <li key={task.id} className="taskItem">
                            <span>{task.title}</span>
                            <button onClick={() => deleteTask(task.id)} className="deleteBtn">
                                <FontAwesomeIcon icon={faTrash} />
                            </button>
                        </li>
                    ))}
                </ul>
            )}
            {tasks.length === 0 ? "" : <p>Items Left: {tasks.length}</p>}
        </div>
    );
};

export default Todo;