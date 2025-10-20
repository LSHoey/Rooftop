import React from "react";
import { Task, TaskState } from "../types";
import { useTaskManager } from "../hooks/useTaskManager.ts"
import { TaskCard } from "./TaskCard.tsx";

interface TaskListProps {
    tasks: Task[],
    updateTaskState: (task: Task, newState: TaskState) => Promise<void>,
    isLoggedIn: boolean, // temporary log in check since no actual user implement
    promptDelete: (taskId: string) => void,
    editTask: (task: Task) => void,
}

const TaskList = ({ tasks, updateTaskState, isLoggedIn, promptDelete, editTask }: TaskListProps) => {
    const { isActionable, getBlockedTasks, getDependentTasks, loading } = useTaskManager();
    return (<>
        {tasks.map(task => {
            const blockedTasks = getBlockedTasks(task);
            const dependentTasks = getDependentTasks(task);
            return (
                <TaskCard
                    key={task.id}
                    task={task}
                    isActionable={(task) => isActionable(task)}
                    blockedTasks={blockedTasks}
                    dependentTasks={dependentTasks}
                    onStateChange={updateTaskState}
                    isLoading={loading}
                    isLoggedIn={isLoggedIn}
                    promptDelete={promptDelete}
                    editTask={editTask}
                />
            );
        })}
    </>);
};

export { TaskList };