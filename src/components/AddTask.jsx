import React, { useState, useEffect } from 'react';
import { useDispatch } from 'react-redux';
import { addTask } from '../redux/actions';

const AddTask = () => {
  const [description, setDescription] = useState('');
  const [debouncedDescription, setDebouncedDescription] = useState('');
  const dispatch = useDispatch();

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedDescription(description);
    }, 300);
    return () => clearTimeout(timer);
  }, [description]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (debouncedDescription.trim()) {
      dispatch(addTask(debouncedDescription));
      setDescription('');
      setDebouncedDescription('');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="add-task-form">
      <input
        type="text"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        placeholder="Enter new task..."
        aria-label="Task description"
      />
      <button type="submit" disabled={!debouncedDescription.trim()}>
        Add Task
      </button>
    </form>
  );
};

export default React.memo(AddTask);