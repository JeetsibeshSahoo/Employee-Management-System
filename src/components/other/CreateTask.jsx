import React, { useContext, useEffect, useState } from 'react';
import { AuthContext } from '../../context/AuthProvider.jsx';


const CreateTask = () => {

    const [userData,setUserData] = useContext(AuthContext);

    const [taskTitle, setTaskTitle] = useState("");
    const [taskDescription, setTaskDescription] = useState("");
    const [taskDate, setTaskDate] = useState("");
    const [assignTo, setAssignTo] = useState("");
    const [category, setCategory] = useState("");

    // const [newTask, setNewTask] = useState({});

    const submitHandler = (e) => {
    e.preventDefault();

    // setNewTask({
    //     title : taskTitle,
    //     description : taskDescription,
    //     date : taskDate,
    //     category,  
    //               // In this block there is small issue arise i.e first ever create task not showing or empty block
    //     active : false, 
    //     newTask : true, 
    //     completed : false, 
    //     failed : false
    // })
    const newTask = {
        title: taskTitle,
        description: taskDescription,
        date: taskDate,
        category,
        newTask: true,
        active: false,
        completed: false,
        failed: false
    };
    
    const data = userData;
    
    data.forEach((ele) => {
        if (assignTo === ele.firstName) {
            ele.tasks.push(newTask)
            ele.taskSummary.newTask += 1;
        }
    });

    
    setUserData(data);
    console.log(data);

    setAssignTo("");
    setCategory("");
    setTaskDescription("");
    setTaskDate("");
    setTaskTitle("");
    }
    

  return (
    <div className='p-5 bg-[#1c1c1c] mt-5 rounded'>
        <form onSubmit={(e) => {
            submitHandler(e)
        }} className='flex flex-wrap w-full items-start justify-between'>
            <div className='w-1/2'>
                <div>
                    <h3 className='text-sm text-gray-300 mb-0.5'>Task Title:</h3>
                    <input value={taskTitle} onChange={(e) => {setTaskTitle(e.target.value)}} className='text-sm py-1 px-2 w-4/5 rounded outline-none bg-transparent border-[1px] border-gray-400' type="text" placeholder='Make a UI design' />
                </div>
                <div>
                    <h3 className='text-sm text-gray-300 mb-0.5'>Date:</h3>
                    <input value={taskDate} onChange={(e) => {setTaskDate(e.target.value)}} className='text-sm py-1 px-2 w-4/5 rounded outline-none bg-transparent border-[1px] border-gray-400' type="date" />
                </div>
                <div>
                    <h3 className='text-sm text-gray-300 mb-0.5'>Assign to:</h3>
                    <input value={assignTo} onChange={(e) => {setAssignTo(e.target.value)}} className='text-sm py-1 px-2 w-4/5 rounded outline-none bg-transparent border-[1px] border-gray-400' type="text" placeholder='Employee name'/>
                </div>
                <div>
                    <h3 className='text-sm text-gray-300 mb-0.5'>Category:</h3>
                    <input value={category} onChange={(e) => {setCategory(e.target.value)}} className='text-sm py-1 px-2 w-4/5 rounded outline-none bg-transparent border-[1px] border-gray-400' type="text" placeholder='Design, Dev, etc'/>
                </div>
            </div>
            <div className='w-2/5 flex flex-col items-start'>
                <h3 className='text-sm text-gray-300 mb-0.5'>Description:</h3>
                <textarea value={taskDescription} onChange={(e) => {setTaskDescription(e.target.value)}} className='w-full h-44 text-sm px-4 py-2 rounded outline-none border-[1px] border-gray-400' name="" id=""></textarea>
                <button className='bg-emerald-400 py-3 hover:bg-emerald-700 px-5 rounded text-sm mt-4 w-full'>Create Task</button>
            </div>
        </form>
      </div>
  )
}

export default CreateTask
