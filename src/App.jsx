import React, { useReducer } from "react";
import TodoInput from "./components/TodoInput";
import TodoList from "./components/TodoList";

const initialState = {
  todos: [],
  filter: "ALL", // "ALL", "COMPLETED", "INCOMPLETE"
};

function reducer(state, action) {
  switch (action.type) {
    case "ADD_TODO":
      if (!action.payload.trim()) return state;
      const newTodo = {
        id: Date.now(),
        text: action.payload,
        completed: false,
      };
      return { ...state, todos: [...state.todos, newTodo] };

    case "TOGGLE_TODO":
      return {
        ...state,
        todos: state.todos.map((todo) =>
          todo.id === action.payload
            ? { ...todo, completed: !todo.completed }
            : todo
        ),
      };

    case "DELETE_TODO":
      return {
        ...state,
        todos: state.todos.filter((todo) => todo.id !== action.payload),
      };

    case "SET_FILTER":
      return { ...state, filter: action.payload };

    default:
      return state;
  }
}

export default function App() {
  const [state, dispatch] = useReducer(reducer, initialState);

  const filteredTodos = state.todos.filter((todo) => {
    if (state.filter === "COMPLETED") return todo.completed;
    if (state.filter === "INCOMPLETE") return !todo.completed;
    return true; // ALL
  });

  return (
    <div className="app-container">
      <h1 className="title">Todo List (useReducer)</h1>
      <TodoInput dispatch={dispatch} />

      <div className="filter-container">
        <button onClick={() => dispatch({ type: "SET_FILTER", payload: "ALL" })}>
          All
        </button>
        <button
          onClick={() => dispatch({ type: "SET_FILTER", payload: "COMPLETED" })}
        >
          Completed
        </button>
        <button
          onClick={() =>
            dispatch({ type: "SET_FILTER", payload: "INCOMPLETE" })
          }
        >
          Incomplete
        </button>
      </div>

      <TodoList todos={filteredTodos} dispatch={dispatch} />
    </div>
  );
}
