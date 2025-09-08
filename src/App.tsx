import { useState } from "react";
import TodoForm from "./components/TodoForm";
import TodoList from "./components/TodoList";
import { Todo } from "./types";

function App() {
  const [todos, setTodos] = useState<Todo[]>([]);

  const addTodo = (text: string) => {
    const newTodo: Todo = {
      id: Date.now(),
      text,
      completed: false,
    };
    setTodos([...todos, newTodo]);
  };

  const toggleTodo = (id: number) => {
    setTodos(
      todos.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  };

  const deleteTodo = (id: number) => {
    setTodos(todos.filter((todo) => todo.id !== id));
  };

  return (
    
    <div className="max-w-md mx-auto mt-10 bg-red-500 p-7 rounded shadow text-white">
      <h1 className="text-3xl text-left">Todo List</h1>
      <p className="my-2">Get things done, one item at a time</p>
      <div className="border-b-2 border-white-500"></div>
      <TodoList todos={todos} onToggle={toggleTodo} onDelete={deleteTodo} />
      <TodoForm onAdd={addTodo} />
    </div>
  );
}

export default App;
