import React, { useEffect, useState } from 'react'
import { MdDeleteForever,MdCheck } from "react-icons/md";

import "./Todo.css"

const Todo = () => {
    const [inputValue,setInputValue]=useState("");
    const [Task,setTask]=useState([]);
    const [datetime,setDateTime]=useState("");
    const handleInputChange=(value)=>{
        setInputValue(value);
        console.log(value);
    }
    const handleFormSubmit=(event)=>{
          event.preventDefault();
          if(!inputValue) return;
          if(Task.includes(inputValue)) {
            setInputValue("");
            return;
          }
          setTask((prev)=>[...prev,inputValue]);
          setInputValue("");
          
    };

    useEffect(()=>{
        const interval=setInterval(() => {
        const now=new Date();
        const formateDate=now.toLocaleDateString();
        const formateTime=now.toLocaleTimeString();
        setDateTime(`${formateDate}-${formateTime}`);
      }, 1000);
        return ()=>clearInterval(interval);
    },[])
    
    const handledelete=(value)=>{
          console.log(Task);
          console.log(value);
          const updateTask = Task.filter((curTask) => curTask !== value);
          setTask(updateTask);
           }

    const handledeleteall=(val)=>{
          setTask([]);
    }

  return (
<section className='todo-container'>
    <header>
        <h1>Todo List.</h1>
        <div className='date-time'>{datetime}</div>
    </header>

    <section className='form'>

         <form onSubmit={handleFormSubmit}>
            <div>
                <input type='text' className='todo-input' autoComplete='off' value={inputValue} onChange={(event)=>handleInputChange(event.target.value)}></input>

            </div>
            <div>
                <button type='submit' className='todo-btn'>Add Task</button>
            </div>
         </form>
    </section>
    <section className="task-list">
        <ul className="todo-list">
          {Task.map((task, index) => (
            <li key={index} className="todo-item">
              <span>{task}</span>
              <button className='check-btn'><MdCheck /></button>
              <button className='delete-btn' onClick={()=>handledelete(task)}><MdDeleteForever /></button>

            </li>
          ))}
        </ul>
        <button className='clear-btn' onClick={handledeleteall}>Clear All</button>

      </section>


</section>  )
}

export default Todo