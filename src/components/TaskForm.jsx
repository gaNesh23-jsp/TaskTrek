import React, { useState } from 'react';
import './TaskForm.css';
import Tag from './Tag';

const TaskForm = ({ setTasks }) => {
  const [taskdata, setTaskdata] = useState({
    task: "",
    status: "todo",
    tags: []
  });

  const checktag = (tag) => {
    return taskdata.tags.includes(tag);
  };

  const selectTag = (tag) => {
    setTaskdata(prev => ({
      ...prev,
      tags: prev.tags.includes(tag)
        ? prev.tags.filter(item => item !== tag)
        : [...prev.tags, tag]
    }));
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setTaskdata(prev => ({ ...prev, [name]: value }));
  };

  const handlesubmit = (e) => {
    e.preventDefault();
    setTasks(prev => [...prev, taskdata]);
    setTaskdata({
  
    task: "",
    status: "todo",
    tags: []
  
    })
  };


  return (
    <header className='app_header'>
      <form onSubmit={handlesubmit}>
        <input
          type='text'
          className='task_input'
          value={taskdata.task}
          name="task"
          onChange={handleChange}
        />

        <div className='task_form_bottom-line'>
          <Tag tagname="HTML" selectTag={selectTag} selected={checktag("HTML")} />
          <Tag tagname="CSS" selectTag={selectTag} selected={checktag("CSS")} />
          <Tag tagname="JS" selectTag={selectTag} selected={checktag("JS")} />
          <Tag tagname="React" selectTag={selectTag} selected={checktag("React")} />

          <select
            className='task_status'
            name='status'
            value={taskdata.status}
            onChange={handleChange}
          >
            <option value='todo'>TODO</option>
            <option value='doing'>DOING</option>
            <option value='done'>DONE</option>
          </select>

          <button type='submit' className='task_submit'>Add Task</button>
        </div>
      </form>
    </header>
  );
};

export default TaskForm;
