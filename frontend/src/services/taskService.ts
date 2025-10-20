import { MockTasks } from "../features/tasks/data/MockTasks.ts";
import { Task } from "../features/tasks/types";

export const getTasks = async (): Promise<Task[]> => {
    return (localStorage.getItem('tasks') ? JSON.parse(localStorage.getItem('tasks')!) : MockTasks);
}

export const addTask = async(task: Task) => {
    const tasks = await getTasks();
    tasks.push(task);
    localStorage.setItem('tasks', JSON.stringify(tasks)); // mimic api calling
    return tasks;
}

export const updateTask = async(updatedTask: Task) => {
    let tasks = await getTasks();
    tasks = tasks.map((t: Task) => t.id === updatedTask.id ? updatedTask : t);
    localStorage.setItem('tasks', JSON.stringify(tasks)); // mimic api calling
    return tasks;
}

export const deleteTask = async(taskId: string) => {
    let tasks = await getTasks();
    tasks = tasks.filter((t: Task) => t.id !== taskId);
    // remove dependencies on deleted task
    tasks = tasks.map((t: Task) => ({
        ...t,
        dependencies: t.dependencies.filter(depId => depId !== taskId)
    }));
    localStorage.setItem('tasks', JSON.stringify(tasks)); // mimic api calling
    return tasks;
}