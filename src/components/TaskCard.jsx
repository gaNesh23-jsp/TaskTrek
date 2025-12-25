import React from 'react';
import './TaskCard.css';
import Tag from './Tag';

const TaskCard = ({ title, tags, handledelete, index }) => {
  return (
    <article className='taskcard'>
      <p className='tasktext'>{title}</p>

      <div className='task_Bottom_line'>
        <div className='tagname'>
          {
            tags.map((tag, tagIndex) => (
              <Tag
                key={tagIndex}
                tagname={tag}
                selected={true}
              />
            ))
          }
        </div>

        <button
          type="button"
          className='deletebutton'
          onClick={() => handledelete(index)}
        >
          ❌
        </button>
      </div>
    </article>
  );
};

export default TaskCard;
