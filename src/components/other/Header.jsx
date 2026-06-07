import React, { useState } from 'react'

const Header = (props) => {

  // const [userName, setUserName] = useState("");

  // if (!data) {
  //   setUserName("Admin");
  // } else {
  //   setUserName(data.firstName);
  // }

  const logOutUser = () => {
    localStorage.setItem("loggedInUser","");
    props.changeUser("");
    // window.location.reload();
  }

  return (
    <div className='flex items-end justify-between'>
      <h1 className='text-2xl font-medium'>Hello, <br /> <span className='font-bold text-3xl'>userName</span> </h1>
      <button onClick={logOutUser} className='bg-red-500 text-lg font-medium text-white rounded-sm px-5 py-2'>Log Out</button>
    </div>
  )
}

export default Header;
