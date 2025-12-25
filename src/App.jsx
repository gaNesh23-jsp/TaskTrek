import React, { useState, useEffect} from 'react';
import TaskForm from './components/TaskForm';
import Task_Column from './components/Task_Column';
import "./App.css";

const oldtasks = localStorage.getItem("tasks")
  console.log(oldtasks)
const App = () => {
  const [tasks, setTasks] = useState(JSON.parse(oldtasks) || []);
useEffect(()=>{
      localStorage.setItem("tasks", JSON.stringify(tasks))
},[tasks])

  const handledelete = (taskIndex)=>{
   const newTasks =  tasks.filter((task, index) => index !== taskIndex)
    setTasks(newTasks)
  }
  return (
    <div className='app'>
      <TaskForm setTasks={setTasks} />

      <main className='app_main'>
        <Task_Column Tagname="🎯 To Do" tasks={tasks} status="todo" handledelete={handledelete} />
        <Task_Column Tagname="🧩 Doing" tasks={tasks} status="doing"  handledelete={handledelete}/>
        <Task_Column Tagname="✅ Done" tasks={tasks} status="done"  handledelete={handledelete}/>
      </main>
    </div>
  );
};

export default App;
