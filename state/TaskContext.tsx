'use client'

import { useEffect, createContext, useState, ReactNode, useContext } from "react"

type Task = {
    id: string;
    title: string;
}

type TaskContextType = {
    tasks: Task[];
    addTask: (title: string) => void;
}

const TaskContext = createContext<TaskContextType | null>(null);

export function TaskProvider ({children}: {children: ReactNode}){
    const [tasks, setTasks] = useState<Task[]>([]);

    function addTask(title: string){
        const newTask = {id: crypto.randomUUID(), title};

        setTasks(prev => [...prev, newTask]);
    }

    const value = {
        tasks,
        addTask
    }

    return (
        <TaskContext.Provider value={value}>
            {children}
        </TaskContext.Provider>
    );
}

export function useTasks() {
    const ctx = useContext(TaskContext);

    if(!ctx) throw new Error ('useTasks must be used in <TaskProvider/>');

    return ctx;
}