"use client"; // for Next.js client components

import { useState } from "react";
import { CopilotPopup } from "@copilotkit/react-ui";
import { useCopilotAction } from "@copilotkit/react-core";

export default function Home() {
  const [todos, setTodos] = useState([]);
  const [input, setInput] = useState("");

  useCopilotAction({
    name: "addTodoItem",
    description: "Add a new todo item to the list",
    parameters: [
      {
        name: "todoText",
        type: "string",
        description: "The text of the todo item to add",
        required: true,
      },
    ],
    handler: async ({ todoText }) => {
      addTodo(todoText);
    },
  });

  useCopilotAction({
    name: "deleteTodoItem",
    description: "Delete a new todo item from the list",
    parameters: [
      {
        name: "todoIndex",
        type: "number",
        description: "The index of the todo item to delete",
        required: true,
      },
    ],
    handler: async ({ todoIndex }) => {
      deleteTodo(todoIndex);
    },
  });

  const addTodo = (todoText) => {
    if (!todoText.trim()) return;
    setTodos([...todos, todoText]);
    setInput("");
  };

  const deleteTodo = (index) => {
    setTodos(todos.filter((_, i) => i !== index));
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-r from-blue-200 to-blue-400 p-6">
      <main className="bg-white shadow-xl rounded-2xl p-8 w-full max-w-lg">
        <h1 className="font-extrabold text-3xl text-center text-blue-700 mb-6">
          Welcome to iTodo
        </h1>

        {/* Input Area */}
        <div className="flex gap-2 mb-6">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Enter your todo..."
            className="flex-1 px-4 py-2 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-400"
          />
          <button
            onClick={() => {
              addTodo(input);
            }}
            className="bg-blue-600 text-white px-5 py-2 rounded-xl font-medium hover:bg-blue-700 transition"
          >
            Add
          </button>
        </div>

        {/* Todo List */}
        <ul className="space-y-3">
          {todos.length === 0 && (
            <p className="text-gray-500 text-center">No todos yet 🚀</p>
          )}
          {todos.map((todo, index) => (
            <li
              key={index}
              className="flex justify-between items-center bg-gray-50 border border-gray-200 p-3 rounded-xl shadow-sm hover:shadow-md transition"
            >
              <span className="text-gray-800 font-medium">{todo}</span>
              <button
                onClick={() => deleteTodo(index)}
                className="bg-red-500 text-white px-3 py-1 rounded-lg hover:bg-red-600 transition"
              >
                Delete
              </button>
            </li>
          ))}
        </ul>

        <CopilotPopup
          instructions={
            "You are assisting the user as best as you can. Answer in the best way possible given the data you have."
          }
          labels={{
            title: "Popup Assistant",
            initial: "Need any help?",
          }}
        />
      </main>
    </div>
  );
}
