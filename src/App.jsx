import { useState } from "react";
import TodoInput from "./components/TodoInput";
import TodoList from "./components/TodoList";
import "./App.css";

export default function App() {
  const [todos, setTodos] = useState([]);
  const [completedCount, setCompletedCount] = useState(0);
  const [removingId, setRemovingId] = useState(null);

  [];

  const addTodo = (text) => {
    setTodos([...todos, { id: Date.now(), text, completed: false }]);
  };

  const toggleTodo = (id) => {

    setCompletedCount((prev) => prev + 1);

    setRemovingId(id);

    setTimeout(() => {
      setTodos((prev) => prev.filter((todo) => todo.id !== id));
      setRemovingId(null);
    }, 300);
  };
  const deleteTodo = (id) => {
    setTodos(todos.filter((todo) => todo.id !== id));
  };

  return (
    <div className="app">
      <div className="logoxname">
        <img src="/logo.png" alt="Logo" className="logo" />
        <h1 className="title">Minimal Do</h1>
      </div>
      <a href="https://devwithkeerati.web.app/" target="_blank" className="cr">
        powered by Keerati Guy Choonu
      </a>
      <p className="score">✅ Completed: {completedCount}</p>
      <TodoInput onAdd={addTodo} />
      <TodoList
        todos={todos}
        onToggle={toggleTodo}
        onDelete={deleteTodo}
        removingId={removingId}
      />
    </div>
  );
}
