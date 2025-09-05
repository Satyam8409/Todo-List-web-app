import React, { useState, useEffect } from 'react';

const TaskDisplay = ({ task, onUpdate }) => {
  const [isEditing, setIsEditing] = useState({
    priority: false,
    dueDate: false,
    time: false,
    completed: false, // Add a new state for the 'completed' field
  });

  const [editableTask, setEditableTask] = useState({
    priority: task.priority,
    dueDate: task.dueDate ? task.dueDate.split('T')[0] : '',
    time: task.time ? task.time : '',
    completed: task.completed, // Initialize with the 'completed' value from the task
  });

  useEffect(() => {
    setEditableTask({
      priority: task.priority,
      dueDate: task.dueDate ? task.dueDate.split('T')[0] : '',
      time: task.time ? task.time : '',
      completed: task.completed,
    });
  }, [task]);

  const handleFieldChange = (field, value) => {
    setEditableTask((prev) => ({ ...prev, [field]: value }));
  };

  const handleBlur = (field) => {
    setIsEditing((prev) => ({ ...prev, [field]: false }));
    if (onUpdate) {
      onUpdate(task._id, { [field]: editableTask[field] });
    }
  };
  
  // New function to handle the status toggle
  const handleStatusToggle = () => {
    const newStatus = editableTask.completed === 'completed' ? 'not-completed' : 'completed';
    setEditableTask(prev => ({ ...prev, completed: newStatus }));
    if (onUpdate) {
      onUpdate(task._id, { completed: newStatus });
    }
  };

  const formattedTime = (time) => {
    if (!time) return 'Not set';
    const [hours, minutes] = time.split(':');
    const h = parseInt(hours, 10);
    const period = h >= 12 ? 'PM' : 'AM';
    const formattedHours = h % 12 || 12;
    return `${formattedHours}:${minutes} ${period}`;
  };

  return (
    <div className="mt-2 flex gap-4 text-sm text-gray-600">
      {/* Editable Priority */}
      <div className="badge badge-outline">
        <span>Priority: </span>
        {isEditing.priority ? (
          <select
            value={editableTask.priority}
            onChange={(e) => handleFieldChange('priority', e.target.value)}
            onBlur={() => handleBlur('priority')}
            autoFocus
          >
            <option value="High">High</option>
            <option value="Medium">Medium</option>
            <option value="Low">Low</option>
          </select>
        ) : (
          <span onClick={() => setIsEditing((prev) => ({ ...prev, priority: true }))}>
            {editableTask.priority}
          </span>
        )}
      </div>

      {/* Editable Due Date */}
      <div className="badge badge-outline">
        <span>Due: </span>
        {isEditing.dueDate ? (
          <input
            type="date"
            value={editableTask.dueDate}
            onChange={(e) => handleFieldChange('dueDate', e.target.value)}
            onBlur={() => handleBlur('dueDate')}
            autoFocus
          />
        ) : (
          <span onClick={() => setIsEditing((prev) => ({ ...prev, dueDate: true }))}>
            {editableTask.dueDate || 'Not set'}
          </span>
        )}
      </div>

      {/* Editable Time */}
      <div className="badge badge-outline">
        <span>Time: </span>
        {isEditing.time ? (
          <input
            type="time"
            value={editableTask.time}
            onChange={(e) => handleFieldChange('time', e.target.value)}
            onBlur={() => handleBlur('time')}
            autoFocus
          />
        ) : (
          <span onClick={() => setIsEditing((prev) => ({ ...prev, time: true }))}>
            {formattedTime(editableTask.time) || 'Not set'}
          </span>
        )}
      </div>

      {/* Task Completed/Not Completed */}
      <div 
        className={`badge badge-outline cursor-pointer 
        ${editableTask.completed === 'completed' ? 'bg-green-200 text-green-800 border-green-400' : 'bg-red-200 text-red-800 border-red-400'}`}
        onClick={handleStatusToggle}
      >
        <span>Status: </span>
        <span>{editableTask.completed}</span>
      </div>
    </div>
  );
};

export default TaskDisplay;