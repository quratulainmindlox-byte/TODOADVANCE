import React, { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import TodoForm from "../components/TodoForm";
import TodoList from "../components/TodoList";
import {
  getTodos,
  createTodo,
  updateTodo,
  deleteTodo
} from "../api/api";
const fetchTodos = async () => {
  try {
    console.log("Calling API...");

    const res = await getTodos();

    console.log("API Response:", res);

    setTodos(res.data);

  } catch (err) {
    console.error("Fetch Error:", err.response?.data || err.message);
  }
};
export default function Home() {
  const [todos, setTodos] = useState([]);

  const fetchTodos = async () => {
    try {
      const res = await getTodos();
      setTodos(res.data);
    } catch (err) {
      console.error("Fetch Error:", err.response?.data || err.message);

      if (err.response?.status === 401) {
        alert("Please login first.");
      }
    }
  };

useEffect(() => {
  const loadTodos = async () => {
    await fetchTodos();
  };

  loadTodos();
}, []);
  const addTodo = async (todo) => {
    try {
      const res = await createTodo(todo);
      setTodos((prev) => [...prev, res.data]);
    } catch (err) {
      console.error("Create Error:", err.response?.data);
    }
  };

  const toggleComplete = async (id) => {
    try {
      const todo = todos.find((t) => t._id === id);

      const res = await updateTodo(id, {
        ...todo,
        completed: !todo.completed,
      });

      setTodos((prev) =>
        prev.map((t) => (t._id === id ? res.data : t))
      );
    } catch (err) {
      console.error("Update Error:", err.response?.data);
    }
  };

  const removeTodo = async (id) => {
    try {
      await deleteTodo(id);
      setTodos((prev) =>
        prev.filter((t) => t._id !== id)
      );
    } catch (err) {
      console.error("Delete Error:", err.response?.data);
    }
  };

  return (
    <div>
      <Navbar />
      <div className="container mx-auto mt-4">
        <TodoForm addTodo={addTodo} />
        <TodoList
          todos={todos}
          toggleComplete={toggleComplete}
          removeTodo={removeTodo}
        />
      </div>
    </div>
  );
}