import React, { useEffect, useState } from 'react';
import { Task } from '../types';

interface AddTaskModalProps {
    isOpen: boolean;
    onClose: () => void;
    onAdd: (task: Task) => void;
    availableTasks: { id: string; title: string }[];
    initialTask?: Task | null;
    onUpdate: (task: Task) => void;
}

const AddTaskModal = ({
    isOpen,
    onClose,
    onAdd,
    availableTasks,
    initialTask = null,
    onUpdate,
}: AddTaskModalProps) => {
    const [title, setTitle] = useState('');
    const [selectedDeps, setSelectedDeps] = useState<string[]>([]);

    useEffect(() => {
        if (initialTask) {
            setTitle(initialTask.title);
            setSelectedDeps(initialTask.dependencies);
        }
    }, [initialTask]);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        const isEdit = initialTask !== null;
        if (title.trim()) {
            const newTask: Task = {
                id: initialTask ? initialTask.id : Date.now().toString(),
                title,
                state: initialTask ? initialTask.state : 'todo',
                dependencies: selectedDeps,
            };
            isEdit ? onUpdate(newTask) : onAdd(newTask);
            setTitle('');
            setSelectedDeps([]);
            onClose();
        }
    };

    const handleDepChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
        const options = Array.from(e.target.selectedOptions);
        setSelectedDeps(options.map(opt => opt.value));
    };

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 bg-black bg-opacity-30 flex items-center justify-center z-50">
            <div className="bg-white rounded-lg shadow-lg p-6 w-full max-w-md">
                <h2 className="text-xl font-bold mb-4">Add New Task</h2>
                <form onSubmit={handleSubmit}>
                    <div className="mb-3">
                        <label className="block text-sm font-medium mb-1">Title</label>
                        <input
                            type="text"
                            className="w-full border rounded px-2 py-1"
                            value={title}
                            onChange={e => setTitle(e.target.value)}
                            required
                        />
                    </div>
                    <div className="mb-3">
                        <label className="block text-sm font-medium mb-1">Dependencies</label>
                        <select
                            multiple
                            className="w-full border rounded px-2 py-1"
                            value={selectedDeps}
                            onChange={handleDepChange}
                        >
                            {availableTasks.map(task => (
                                <option key={task.id} value={task.id}>
                                    {task.title}
                                </option>
                            ))}
                        </select>
                        <small className="text-gray-500">Hold Ctrl to select multiple</small>
                    </div>
                    <div className="flex justify-end gap-2 mt-4">
                        <button
                            type="button"
                            className="px-4 py-2 bg-gray-300 rounded"
                            onClick={onClose}
                        >
                            Cancel
                        </button>
                        <button
                            type="submit"
                            className="px-4 py-2 bg-blue-600 text-white rounded"
                        >
                            Add Task
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default AddTaskModal;