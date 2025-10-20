import { CheckCircle2, Circle, Clock, Pencil, Trash, XCircle } from 'lucide-react';
import { Task, TaskState } from '../types';

interface TaskCardProps {
    task: Task;
    isActionable: (task: Task) => boolean;
    dependentTasks: Task[];
    blockedTasks: Task[];
    onStateChange: (task: Task, newState: TaskState) => void;
    isLoading?: boolean;
    isLoggedIn?: boolean;
    promptDelete: (taskId: string) => void;
    editTask: (task: Task) => void;
}

export const TaskCard = ({
    task,
    isActionable,
    dependentTasks,
    blockedTasks,
    onStateChange,
    isLoading = false,
    isLoggedIn = false,
    promptDelete,
    editTask,
}: TaskCardProps) => {

    const getStateIcon = (state: TaskState) => {
        switch (state) {
            case 'done':
                return <CheckCircle2 className="w-5 h-5 text-green-600" />;
            case 'in_progress':
                return <Clock className="w-5 h-5 text-blue-600" />;
            case 'blocked':
                return <XCircle className="w-5 h-5 text-red-600" />;
            default:
                return <Circle className="w-5 h-5 text-gray-400" />;
        }
    };

    const getStateBadgeColor = (state: TaskState): string => {
        switch (state) {
            case 'done':
                return 'bg-green-100 text-green-800 border-green-300';
            case 'in_progress':
                return 'bg-blue-100 text-blue-800 border-blue-300';
            case 'blocked':
                return 'bg-red-100 text-red-800 border-red-300';
            default:
                return 'bg-gray-100 text-gray-800 border-gray-300';
        }
    };


    return (
        <div
            className={`bg-white rounded-lg shadow-md p-6 mb-4 hover:shadow-lg transition-shadow ${task.state === 'blocked' ? 'border-l-4 border-red-400' : ''
                }`}
        >
            <div className="flex items-start justify-between gap-4">
                <div className="flex items-start gap-3 flex-1">
                    {getStateIcon(task.state)}
                    <div className="flex-1">
                        <h3 className="text-lg font-semibold text-slate-800 mb-2">
                            {task.title}
                        </h3>

                        {/* Dependencies */}
                        {task.dependencies.length > 0 && (
                            <div className="mb-3">
                                <p className="text-sm text-slate-600 mb-1">Depends on:</p>
                                <div className="flex flex-wrap gap-2">
                                    {dependentTasks.length === 0 && (
                                        <span className="text-xs px-2 py-1 bg-slate-50 text-slate-700 rounded border border-slate-200">
                                            None
                                        </span>
                                    )}
                                    {dependentTasks.map(dep => {
                                        return (
                                            <span
                                                key={dep.id}
                                                className={`text-xs px-2 py-1 rounded border ${dep?.state === 'done'
                                                    ? 'bg-green-50 text-green-800 border-green-300'
                                                    : 'bg-red-50 text-red-800 border-red-300'
                                                    }`}
                                            >
                                                {dep.title} {dep?.state === 'done' ? '✓' : '✗'}
                                            </span>
                                        );
                                    })}
                                </div>
                            </div>
                        )}

                        {/* Blocks */}
                        {blockedTasks.length > 0 && (
                            <div className="mb-3">
                                <p className="text-sm text-slate-600 mb-1">
                                    Blocks {blockedTasks.length} task{blockedTasks.length > 1 ? 's' : ''}:
                                </p>
                                <div className="flex flex-wrap gap-2">
                                    {blockedTasks.map(dep => (
                                        <span
                                            key={dep.id}
                                            className="text-xs px-2 py-1 bg-slate-50 text-slate-700 rounded border border-slate-200"
                                        >
                                            {dep.title}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        )}

                        {/* Status */}
                        <div className="flex items-center gap-2 flex-wrap">
                            <span className="text-sm text-slate-600">Status:</span>
                            <span
                                className={`text-xs font-semibold px-3 py-1 rounded-full border ${getStateBadgeColor(
                                    task.state
                                )}`}
                            >
                                {task.state.replace('_', ' ').toUpperCase()}
                            </span>
                            {!isActionable(task) && (
                                <span className="text-xs text-red-600 font-medium">
                                    (Dependencies not met)
                                </span>
                            )}
                        </div>
                    </div>
                </div>

                {/* State Selector */}
                <div className="flex flex-col gap-2">
                    <select
                        value={task.state}
                        onChange={(e) => onStateChange(task, e.target.value as TaskState)}
                        disabled={task.state === 'blocked' || isLoading}
                        className={`px-3 py-2 border rounded-lg text-sm font-medium bg-white focus:outline-none focus:ring-2 focus:ring-slate-500 ${task.state === 'blocked'
                            ? 'opacity-50 cursor-not-allowed border-red-300 bg-red-50'
                            : 'border-slate-300 hover:border-slate-400 cursor-pointer'
                            }`}
                    >
                        <option value="todo">Todo</option>
                        <option value="in_progress">In Progress</option>
                        <option value="done">Done</option>
                    </select>
                    {task.state === 'blocked' && (
                        <span className="text-xs text-red-600 text-center">Auto-blocked</span>
                    )}
                </div>
                {isLoggedIn && (
                    <>
                        <div className="flex items-center">
                            <button className="mr-2" onClick={() => promptDelete(task.id)}>
                                <Trash className="w-5 h-5 text-gray-400 mt-2" />
                            </button>
                            <button className="mr-2" onClick={() => editTask(task)}>
                                <Pencil className="w-5 h-5 text-gray-400 mt-2" />
                            </button>
                        </div>
                    </>
                )}
            </div>
        </div>
    );
};