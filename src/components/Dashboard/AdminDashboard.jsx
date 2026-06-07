import React from 'react'
import Header from '../other/Header.jsx';
import CreateTask from '../other/CreateTask.jsx';
import AllTask from '../other/AllTask.jsx';

const AdminDashboard = (props) => {
  return (
    <div className='h-screen w-full p-7'>
      <Header changeUser={props.changeUser} />
      <CreateTask data={props.data} />
      <AllTask data={props.data} />
    </div>
  )
}

export default AdminDashboard
