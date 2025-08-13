import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import Task from './Task';
import { setFilter } from '../redux/actions';

const ListTask = () => {
  const dispatch = useDispatch();
  const tasks = useSelector(state => state.tasks);
  const filter = useSelector(state => state.filter);

  const filteredTasks = tasks.filter(task => {
    if (filter === 'done') return task.isDone;
    if (filter === 'not_done') return !task.isDone;
    return true;
  });

  return (
    <div className="task-list">
      <div className="filters">
        <button onClick={() => dispatch(setFilter('all'))}>Toutes</button>
        <button onClick={() => dispatch(setFilter('done'))}>Terminées</button>
        <button onClick={() => dispatch(setFilter('not_done'))}>Non Terminées</button>
      </div>

      {filteredTasks.map(task => (
        <Task key={task.id} task={task} />
      ))}
    </div>
  );
};

export default ListTask;