export default function TodoItem({ todo, onToggle, onDelete, isRemoving }) {
  return (
    <li className={`todo-item ${isRemoving ? "removing" : ""}`}>
      <label>
        <input
          type="checkbox"
          onChange={() => onToggle(todo.id)}
        />
        <span>{todo.text}</span>
      </label>

      <button className="delete" onClick={() => onDelete(todo.id)}>
        ✕
      </button>
    </li>
  );
}