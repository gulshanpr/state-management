export type TaskId = string;

export type Task = {
    id: TaskId;
    title: string;
    done: boolean;
    tags: string[];
    createdAt: number;
}

export type TaskFilters = {
    query: string;
    tag: string | null;
    status: 'all' | 'open' | 'done';
}