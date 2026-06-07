import React, { useState } from 'react'

const Login = ({handleLogin}) => {

  

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const submitHandler = (e) => {
    e.preventDefault();
    handleLogin(email,password);
    setEmail("");
    setPassword("");
  }

  return (
    <div className='flex h-screen w-screen items-center justify-center'>
      <div className='border-2 border-emerald-400 p-20 rounded-xl'>
        <form onSubmit={(e) => {submitHandler(e)}} className='flex flex-col items-center justify-center'>
            <input
            value={email} 
            onChange={(e) => {
              setEmail(e.target.value);
            }} 
            required 
            className='outline-none bg-transparent border-2 border-emerald-400 rounded-full text-xl py-2 px-6 placeholder:text-gray-400' 
            type="email" 
            placeholder='Enter your email' />
            
            <input 
            value={password}
            onChange={(e) => {
              setPassword(e.target.value);
            }}
            required 
            className='outline-none bg-transparent border-2 border-emerald-400 rounded-full text-xl py-2 px-6 placeholder:text-gray-400 mt-3' 
            type="password" 
            placeholder='Enter your password' />
            
            <button className='text-white outline-none border-none hover:bg-emerald-700 bg-emerald-400 rounded-full text-lg w-full py-2 px-8 placeholder:text-white mt-7 font-semibold'>Log in</button>
        </form>
      </div>
    </div>
  )
}

export default Login;
