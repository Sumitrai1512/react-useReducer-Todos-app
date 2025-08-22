import React, { useState } from "react";

export default function TodoInput({ dispatch }) {
  const [text, setText] = useState("");

  const handleAdd = () => {
    dispatch({ type: "ADD_TODO", payload: text });
    setText("");
  };

  return (
    <div className="todo-input">
      <input
        type="text"
        value={text}
        placeholder="Enter todo..."
        onChange={(e) => setText(e.target.value)}
      />
      <button onClick={handleAdd}>Add Todo</button>
    </div>
  );
}
