import React from 'react'

const TaskListNumbers = ({data}) => {
  return (
    <div id='taskNumbers' className='flex justify-between gap-5 screen mt-10 overflow-x-auto'>
      <div className='px-9 py-6 bg-red-400 w-[45%] rounded-xl'>
        <h2 className='text-3xl font-semibold'>{data.taskSummary.newTask}</h2>
        <h3 className='font-medium text-xl'>New Task</h3>
      </div>
      <div className='px-9 py-6 bg-blue-400 w-[45%] rounded-xl'>
        <h2 className='text-3xl font-semibold'>{data.taskSummary.completed}</h2>
        <h3 className='font-medium text-xl'>Completed Task</h3>
      </div>
      <div className='px-9 py-6 bg-green-400 w-[45%] rounded-xl'>
        <h2 className='text-3xl font-semibold'>{data.taskSummary.active}</h2>
        <h3 className='font-medium text-xl'>Accepted Task</h3>
      </div>
      <div className='px-9 py-6 bg-yellow-400 w-[45%] rounded-xl'>
        <h2 className='text-3xl font-semibold'>{data.taskSummary.failed}</h2>
        <h3 className='font-medium text-xl'>Failed Task</h3>
      </div>
    </div>
  )
}

export default TaskListNumbers;
