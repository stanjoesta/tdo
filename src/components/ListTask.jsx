import React, { useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { selectFilteredTasks } from '../redux/selectors';
import { setFilter, loadTasks } from '../redux/actions';
import Task from './Task';
import { useTransition, animated } from 'react-spring';

const ListTask = () => {
  const dispatch = useDispatch();
  const tasks = useSelector(selectFilteredTasks);
  
  useEffect(() => {
    const savedState = localStorage.getItem('reduxState');
    if (savedState) {
      dispatch(loadTasks(JSON.parse(savedState).tasks));
    }
  }, [dispatch]);

  const transitions = useTransition(tasks, {
    keys: task => task.id,
    from: { opacity: 0, height: 0 },
    enter: { opacity: 1, height: 60 },
    leave: { opacity: 0, height: 0 },
    config: { tension: 220, friction: 20 }
  });

  return (
    <div className="task-list">
      <div className="filter-buttons">
        <button onClick={() => dispatch(setFilter('all'))}>All</button>
        <button onClick={() => dispatch(setFilter('done'))}>Completed</button>
        <button onClick={() => dispatch(setFilter('pending'))}>Pending</button>
      </div>
      
      {transitions((style, item) => (
        <animated.div style={style}>
          <Task task={item} />
        </animated.div>
      ))}
    </div>
  );
};

export default React.memo(ListTask);