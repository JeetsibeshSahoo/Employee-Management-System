import React, { useContext } from 'react'
import { AuthContext } from '../../context/AuthProvider.jsx';

const AllTask = () => {

  const [userData,setUserData] = useContext(AuthContext);
  // console.log(authData.employees)

  return (
    <div className='p-5 bg-[#1c1c1c] rounded mt-5'>
      <div className='bg-pink-400 mb-2 px-4 py-2 flex justify-between rounded'>
        <h2 className='text-lg font-medium w-1/5 bg-purple-500'>Employee Name</h2>
        <h3 className='text-lg font-medium w-1/5 bg-purple-500'>New Task</h3>
        <h5 className='text-lg font-medium w-1/5 bg-purple-500'>Active Task</h5>
        <h5 className='text-lg font-medium w-1/5 bg-purple-500'>Completed</h5>
        <h5 className='text-lg font-medium w-1/5 bg-purple-500'>Failed</h5>
      </div>
      <div className=''>
        {
        userData.map((ele,index) => {
          return  <div key={index} className='border-2 border-emerald-500 mb-2 px-4 py-2 flex justify-between rounded'>
            <h2 className='text-lg font-medium w-1/5'>{ele.firstName}</h2>
            <h3 className='text-lg font-medium w-1/5 text-blue-600'>{ele.taskSummary.newTask}</h3>
            <h5 className='text-lg font-medium w-1/5 text-yellow-400'>{ele.taskSummary.active}</h5>
            <h5 className='text-lg font-medium w-1/5 text-purple-600'>{ele.taskSummary.completed}</h5>
            <h5 className='text-lg font-medium w-1/5 text-red-600'>{ele.taskSummary.failed}</h5>
          </div>
        })
      }
      </div>
    </div>
  )
}

export default AllTask
