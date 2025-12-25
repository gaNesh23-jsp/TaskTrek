import React from 'react';
import './Task_Column.css';
import TaskCard from './TaskCard';

const Task_Column = ({ Tagname, tasks, status, handledelete }) => {
  return (
    <section className='task_column'>
      <h2 className='task_heading'>{Tagname}</h2>

      {
        tasks.map((task, index) =>
          task.status === status && (
            <TaskCard
              key={index}
              title={task.task}
              tags={task.tags}
              handledelete={handledelete}
              index={index}
            />
          )
        )
      }
    </section>
  );
};

export default Task_Column;
