'use client';

import { useRef } from "react";
import { useTasks } from "@/state/TaskContextWithReducer";

export default function AddTask() {
    const { dispatch } = useTasks();

    const inputRef = useRef<HTMLInputElement>(null);

    function onSubmit(e: React.FormEvent) {
        e.preventDefault();

        const title = inputRef.current?.value?.trim() || '';
        if (!title) return;

        dispatch({ type: 'ADD_TASK', title });

        if (inputRef.current) {
            inputRef.current.value = '';
            inputRef.current.focus();
        }
    }
    return (
        <form onSubmit={onSubmit} style={{ display: 'flex', gap: 8 }}>
            <input ref={inputRef} placeholder="New task…" />
            <button type="submit">Add</button>
        </form>
    );

}