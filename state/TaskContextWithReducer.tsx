'use client'

import { useEffect, createContext, useReducer, ReactNode, useState, useContext } from "react"

type Task = {
    id: string;
    title: string;
    done?: boolean;
}

type State = {
    tasks: Task[];
}

type Action =
    | { type: "ADD_TASK"; title: string }
    | { type: "DELETE_TASK"; id: string }
    | { type: "TOGGLE_TASK"; id: string }

function reducer(state: State, action: Action): State {
    switch (action.type) {
        case 'ADD_TASK':
            return {
                ...state,
                tasks: [...state.tasks, { id: crypto.randomUUID(), title: action.title }],
            };

        case 'DELETE_TASK':
            return {
                ...state,
                tasks: state.tasks.filter(t => t.id !== action.id),
            }
        case 'TOGGLE_TASK':
            return {
                ...state,
                tasks: state.tasks.map(t =>
                    t.id === action.id ? { ...t, done: !t.done } : t
                )
            }
        default:
            return state;
    }
}
const TaskContext = createContext<{ state: State; dispatch: React.Dispatch<Action> } | null>(null);

export function TaskProvider({ children }: { children: ReactNode }) {
    const [state, dispatch] = useReducer(reducer, { tasks: [] });

    const value = {
        state,
        dispatch
    }
    return (
        <TaskContext.Provider value={value}>
            {children}
        </TaskContext.Provider>
    );
}

export function useTasks() {
    const ctx = useContext(TaskContext);
    if (!ctx) throw new Error('useTasks must be used within TaskProvider');
    return ctx;
}
