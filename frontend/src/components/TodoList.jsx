import React from "react";
import TodoItem from "./TodoItem";

export default function TodoList({ todos, toggleComplete, removeTodo }) {
  return (
    <div className="bg-white rounded shadow p-4">
      {todos.length === 0 && <p className="text-gray-500">No todos yet!</p>}
      {todos.map((todo) => (
        <TodoItem
          key={todo._id}
          todo={todo}
          toggleComplete={toggleComplete}
          removeTodo={removeTodo}
        />
      ))}
    </div>
  );
}