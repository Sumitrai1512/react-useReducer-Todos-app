import React from "react";

export default function TodoItem({ todo, dispatch }) {
  return (
    <li className="todo-item">
      <span
        onClick={() => dispatch({ type: "TOGGLE_TODO", payload: todo.id })}
        className={todo.completed ? "completed" : ""}
      >
        {todo.text}
      </span>
      <button
        className="delete-btn"
        onClick={() => dispatch({ type: "DELETE_TODO", payload: todo.id })}
      >
        Delete
      </button>
    </li>
  );
}
