import { useEffect, useMemo, useState } from "react";
import { Task, TaskState } from "../types.ts";
import { eventBus } from "../../../lib/eventBus.ts";
import { addTask, deleteTask, getTasks, updateTask } from "../../../services/taskService.ts";

export const useTaskManager = () => {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [filter, setFilter] = useState<TaskState | 'all'>('all');
  const [loading, setLoading] = useState<boolean>(false);

  useEffect(() => {
    const fetchTasks = async () => {
      startLoading();
      const fetchedTasks = await getTasks();
      setTasks(fetchedTasks);
      stopLoading();
    };
    fetchTasks();
  }, []);

  const startLoading = () => {
    setLoading(true);
  }

  const stopLoading = () => {
    setLoading(false);
  }

  const updateTasks = (updatedTasks: Task[]) => {
    setTasks(updatedTasks);
  }

  const onAddTask = async (task: Task) => {
    const updatedTasks = await addTask(task);
    updateTasks(updatedTasks);
  }
  const onUpdateTask = async (task: Task) => {
    const updatedTasks = await updateTask(task);
    updateTasks(updatedTasks);
  }

  const onDeleteTask = async (taskId: string) => {
    const updatedTasks = await deleteTask(taskId);
    updateTasks(updatedTasks);
  }

  const getFilteredTask = (): Task[] => {
    if (filter === "all") return tasks;
    return tasks.filter(task => task.state === filter);
  }

  const taskDependenciesMap = useMemo(() => {
    const map: Record<string, Task[]> = {};
    tasks.forEach(task => {
      task.dependencies.forEach(dep => {
        if (!map[dep]) {
          map[dep] = [];
        }
        map[dep].push(task);
      });
    });
    return map;
  }, [tasks]);

  const isActionable = (task: Task): boolean => {
    return task.state === "todo" || task.state === "in_progress";
  };

  const getBlockedTasks = (task: Task): Task[] => {
    return taskDependenciesMap[task.id] || [];
  };

  const getDependentTasks = (task: Task): Task[] => {
    return task.dependencies.map((depId) => tasks.find(t => t.id === depId)).filter(Boolean) as Task[];
  }

  const updateTaskState = async (task: Task, newState: TaskState) => {
    startLoading();
    // tasks that depend on this task
    var newTasks: Task[] = tasks.map(t =>
      t.id === task.id ? { ...t, state: newState } : t
    );
    task.state = newState;
    const computed = await recomputeTaskStates(task, newTasks);
    setTasks([...computed]);
    stopLoading();
  };

  const recomputeTaskStates = async (task: Task, allTasks: Task[], visited: string[] = []): Promise<Task[]> => {
    if (visited.includes(task.id)) {
      return allTasks;
    }
    const dependents = getBlockedTasks(task);
    let updatedTasks: Task[] = allTasks.map(t => {
      const currentDependent = dependents.find(dt => dt.id === t.id);
      if (currentDependent && !visited?.includes(t.id)) {
        visited?.push(t.id);
        switch (task.state) {
          case 'todo':
          case 'in_progress':
            eventBus.emit('task:blocked', { task: currentDependent }); // emit event for toast
            return { ...t, state: 'blocked' };
          case 'done':
            if (currentDependent.state === 'blocked') {
              eventBus.emit('task:unblocked', { task: currentDependent }); // emit event for toast
              return { ...t, state: 'todo' };
            }
            return t;
          // Reset to todo when dependency done
          default:
            return t;
        }
      }
      return t;
    });

    for (const dep of dependents) {
      updatedTasks = await recomputeTaskStates(dep, updatedTasks, visited);
    }
    return updatedTasks;
  };

  return {
    tasks,
    filter,
    loading,
    updateTasks,
    onAddTask,
    onUpdateTask,
    onDeleteTask,
    setTasks,
    setFilter,
    updateTaskState,
    getFilteredTask,
    getBlockedTasks,
    getDependentTasks,
    isActionable,
  };
}
