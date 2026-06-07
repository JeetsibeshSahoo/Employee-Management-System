import React from 'react'
import AcceptTask from './AcceptTask.jsx'
import NewTask from './NewTask.jsx'
import FailedTask from './FailedTask.jsx'
import CompleteTask from './CompleteTask.jsx'

const TaskList = ({data}) => {
  
  return (
    <div id='tasklist' className='flex overflow-x-auto items-center justify-start gap-5 flex-nowrap h-[50%] w-full mt-10 py-5'>
      {data.tasks.map((ele,index) => {
        if (ele.active) {
          return <AcceptTask key={index} data={ele} />
        }
        if (ele.newTask) {
          return <NewTask key={index} data={ele} />
        }
        if (ele.completed) {
          return <CompleteTask key={index} data={ele} />
        }
        if (ele.failed) {
          return <FailedTask key={index} data={ele} />
        }
      })} 
    </div>
  )
}

export default TaskList
