import React from 'react';
import { useDispatch } from 'react-redux';
import { toggleTask, editTask } from '../redux/actions';
import { animated, useSpring } from 'react-spring';

const Task = React.memo(({ task }) => {
  const dispatch = useDispatch();
  const [isEditing, setIsEditing] = React.useState(false);
  const [editedText, setEditedText] = React.useState(task.description);

  const animationProps = useSpring({
    opacity: 1,
    from: { opacity: 0 },
    config: { tension: 200, friction: 20 }
  });

  const handleEdit = () => {
    if (isEditing) {
      dispatch(editTask(task.id, editedText));
    }
    setIsEditing(!isEditing);
  };

  return (
    <animated.div style={animationProps} className="task-item">
      <input
        type="checkbox"
        checked={task.isDone}
        onChange={() => dispatch(toggleTask(task.id))}
      />
      {isEditing ? (
        <input
          type="text"
          value={editedText}
          onChange={(e) => setEditedText(e.target.value)}
          autoFocus
        />
      ) : (
        <span className={task.isDone ? 'completed' : ''}>{task.description}</span>
      )}
      <button onClick={handleEdit}>
        {isEditing ? 'Save' : 'Edit'}
      </button>
    </animated.div>
  );
});

export default Task;