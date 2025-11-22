"use client";

import { useState } from "react";

export default function Home() {
  const [task, setTask] = useState("");
  const [todos, setTodos] = useState<{ id: number; text: string; done: boolean }[]>([]);

  const addTask = () => {
    if (!task.trim()) return;
    setTodos([...todos, { id: Date.now(), text: task, done: false }]);
    setTask("");
  };


  const deleteTask = (id: number) => {
    setTodos(todos.filter((t) => t.id !== id));
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-100 dark:bg-black p-8">
      <main className="w-full max-w-xl rounded-2xl bg-white dark:bg-zinc-900 p-8 shadow-xl">
        <h1 className="text-3xl font-semibold mb-6 text-black dark:text-white">
          To-Do List
        </h1>

        <div className="flex gap-3 mb-6">
          <input
            value={task}
            onChange={(e) => setTask(e.target.value)}
            className="flex-1 rounded-lg border px-3 py-2 dark:bg-zinc-800 dark:text-white"
            placeholder="Enter a task..."
          />
          <button
            onClick={addTask}
            className="rounded-lg bg-blue-600 text-white px-4 py-2 hover:bg-blue-700"
          >
            Add
          </button>
        </div>

        <ul className="flex flex-col gap-3">
          {todos.map((t) => (
            <li
              key={t.id}
              className="flex justify-between items-center rounded-lg border px-4 py-3 dark:bg-zinc-800 dark:text-white"
            >
              <span
                onClick={() => toggleDone(t.id)}
                className={`cursor-pointer ${
                  t.done ? "line-through text-zinc-500" : ""
                }`}
              >
                {t.text}
              </span>

              <button
                onClick={() => deleteTask(t.id)}
                className="text-red-500 hover:text-red-700"
              >
                Delete
              </button>
            </li>
          ))}
        </ul>
      </main>
    </div>
  );
}
