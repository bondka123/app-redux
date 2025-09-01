import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import Task from './Task';
import { setFilter } from '../redux/tasksSlice';

const ListTask = () => {
  const tasks = useSelector((state) => state.tasks.list);
  const filter = useSelector((state) => state.tasks.filter);
  const dispatch = useDispatch();

  const filteredTasks = tasks.filter((task) => {
    if (filter === 'done') return task.isDone;
    if (filter === 'not_done') return !task.isDone;
    return true;
  });

  return (
    <div>
      <h3>Filtrer :</h3>
      <button onClick={() => dispatch(setFilter('all'))}>Tous</button>
      <button onClick={() => dispatch(setFilter('done'))}>Fait</button>
      <button onClick={() => dispatch(setFilter('not_done'))}>Pas fait</button>

      <div style={{ marginTop: '20px' }}>
        {filteredTasks.map((task) => (
          <Task key={task.id} task={task} />
        ))}
      </div>
    </div>
  );
};

export default ListTask;
