import TodoItem from "./TodoItem";

export default function TodoList({ todos, onToggle, onDelete, removingId }) {
  return (
    <ul className="todo-list">
      {todos.map((todo) => (
        <TodoItem
          key={todo.id}
          todo={todo}
          onToggle={onToggle}
          onDelete={onDelete}
          isRemoving={removingId === todo.id}
        />
      ))}
    </ul>
  );
}
