'use client';

import AddTask from "@/components/AddTask";
import { useTasks } from "@/state/TaskContextWithReducer";

export default function Home() {
  const { state, dispatch } = useTasks();


  return (
    <main className="p-6">
      <h1> Tasks</h1>
      <AddTask />
      <ul className="mt-4">
        {state.tasks.map(t => (
          <li key={t.id}>
            <label>
              <input
                type="checkbox"
                checked={!!(t as any).done}
                onChange={() => dispatch({ type: 'TOGGLE_TASK', id: t.id })}
                style={{ marginRight: 6 }}
              />
              <span style={{ textDecoration: (t as any).done ? 'line-through' : 'none', opacity: (t as any).done ? 0.6 : 1 }}>
                {t.title}
              </span>
            </label>
            <button
              onClick={() => dispatch({ type: 'DELETE_TASK', id: t.id })}
              style={{ marginLeft: 8 }}
            >
              x
            </button>
          </li>

        ))}
      </ul>
    </main >
  );
}
