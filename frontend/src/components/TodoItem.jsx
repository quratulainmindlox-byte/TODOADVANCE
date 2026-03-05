import React from "react";

export default function TodoItem({ todo, toggleComplete, removeTodo }) {
  return (
    <div className="flex justify-between items-center p-2 border-b">
      <div>
        <input
          type="checkbox"
          checked={todo.completed}
          onChange={() => toggleComplete(todo._id)}
          className="mr-2"
        />
        <span className={todo.completed ? "line-through text-gray-500" : ""}>
          {todo.title}
        </span>
      </div>
      <button
        onClick={() => removeTodo(todo._id)}
        className="text-red-500 hover:underline"
      >
        Delete
      </button>
    </div>
  );
}