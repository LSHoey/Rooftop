import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router';
import { FilterBar } from '../features/tasks/components/FilterBar.tsx';
import { TaskList } from '../features/tasks/components/TaskList.tsx';
import { useTaskManager } from '../features/tasks/hooks/useTaskManager.ts';
import { eventBus } from '../lib/eventBus.ts';
import { ToastContainer, toast } from 'react-toastify';
import AddTaskModal from '../features/tasks/components/AddTaskModal.tsx';
import { Task } from '../features/tasks/types.ts';

const TaskPage = () => {
  const { filter, setFilter, getFilteredTask, updateTaskState, onAddTask, onUpdateTask, onDeleteTask } = useTaskManager();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [initialTask, setInitialTask] = useState<Task | null>(null);

  const filteredTasks = getFilteredTask();
  const isLoggedIn = localStorage.getItem('token') !== null;
  const navigate = useNavigate();

  useEffect(() => {
    // Example event listener for task blocked events
    const onTaskBlocked = (data: any) => {
      toast.error(`Task "${data.task.title}" is blocked due to incomplete dependencies.`);
    };

    const onTaskUnblocked = (data: any) => {
      toast.success(`Task "${data.task.title}" is unblocked and can be resumed.`);
    };

    const loginSucess = () => {
      toast.success(`Login successful. Welcome back!`);
    }

    eventBus.on('task:blocked', onTaskBlocked);
    eventBus.on('task:unblocked', onTaskUnblocked);
    eventBus.on('login:success', loginSucess);
    return () => {
      eventBus.off('task:blocked', onTaskBlocked);
      eventBus.off('task:unblocked', onTaskUnblocked);
      eventBus.off('login:success', loginSucess);
    }
  }, []);



  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 p-8">
      <div className="max-w-4xl mx-auto">
        <div className='flex items-center justify-between '>
          <h1 className="text-4xl font-bold text-slate-800 mb-2">Smart Todo List</h1>
          {!isLoggedIn && <button className="mb-4 px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600" onClick={() => navigate('/login')}>Login</button>}
        </div>
        <p className="text-slate-600 mb-8">
          Task management
        </p>
        {isLoggedIn ? <button
          className="mb-4 px-4 py-2 bg-green-500 text-white rounded hover:bg-green-600"
          onClick={() => setIsModalOpen(true)}>Add Task</button>
          : <div>Please log in to manage your tasks.</div>
        }
        <FilterBar filter={filter} onFilterChange={setFilter} />
        <TaskList
          tasks={filteredTasks}
          updateTaskState={updateTaskState}
          isLoggedIn={isLoggedIn}
          promptDelete={onDeleteTask}
          editTask={(task: Task) => { setInitialTask(task); setIsModalOpen(true); }}
        />
        <ToastContainer />
        {isModalOpen && (
          <AddTaskModal
            isOpen={isModalOpen}
            onClose={() => setIsModalOpen(false)}
            onAdd={(task: Task) => { onAddTask(task); setIsModalOpen(false); }}
            onUpdate={(task: Task) => { onUpdateTask(task); setIsModalOpen(false); }}
            availableTasks={filteredTasks}
            initialTask={initialTask}
          />
        )}
      </div>
    </div>
  );
};

export default TaskPage;