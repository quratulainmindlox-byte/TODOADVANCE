const Todo = require("../models/Todo");

// @desc    Create new todo
// @route   POST /api/todos
// @access  Private
const createTodo = async (req, res) => {
  const { title, description, priority } = req.body;

  if (!title) return res.status(400).json({ message: "Title is required" });

  const todo = await Todo.create({
    user: req.user.id,
    title,
    description,
    priority,
  });

  res.status(201).json(todo);
};

// @desc    Get todos of logged-in user
// @route   GET /api/todos
// @access  Private
const getTodos = async (req, res) => {
  const todos = await Todo.find({ user: req.user.id }).sort({ createdAt: -1 });
  res.json(todos);
};

// @desc    Update todo
// @route   PUT /api/todos/:id
// @access  Private
const updateTodo = async (req, res) => {
  const todo = await Todo.findById(req.params.id);

  if (!todo) return res.status(404).json({ message: "Todo not found" });

  // Only owner can update
  if (todo.user.toString() !== req.user.id) {
    return res.status(401).json({ message: "Not authorized" });
  }

  const updatedTodo = await Todo.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
  });

  res.json(updatedTodo);
};

// @desc    Delete todo
// @route   DELETE /api/todos/:id
// @access  Private
const deleteTodo = async (req, res) => {
  const todo = await Todo.findById(req.params.id);

  if (!todo) return res.status(404).json({ message: "Todo not found" });

  if (todo.user.toString() !== req.user.id) {
    return res.status(401).json({ message: "Not authorized" });
  }

  await todo.deleteOne();

  res.json({ message: "Todo removed" });
};

module.exports = {
  createTodo,
  getTodos,
  updateTodo,
  deleteTodo,
};
