import React from 'react'
import { useState } from 'react'

const Login = () => {

    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')

    const submitHandler = (e) => {
        e.preventDefault()
        console.log("email is :", email, "password is :", password)

        setEmail('')
        setPassword('') 
    }

    return (
        <div className='flex w-screen h-screen items-center justify-center'>
            <div className='border-2 rounded-xl border-emerald-600 p-20'>
                <form onSubmit={(e) => {
                    submitHandler(e)
                }} className='flex flex-col items-center justify-center'>
                    <input
                        value={email}
                        onChange={
                            (e) => {
                                setEmail(e.target.value)
                            }}
                        required 
                        className=' outline-none bg-transparent border-2 border-emerald-600 rounded-full py-2 px-6 placeholder:text-gray-400' type="email" placeholder='Enter Your Email' />
                    <input 
                    value={password}
                    onChange={
                        (e) => {
                            setPassword(e.target.value)
                        }}
                    required 
                    className=' outline-none bg-transparent border-2 border-emerald-600 rounded-full py-2 px-6 mt-3 placeholder:text-gray-400' type="password" placeholder='Enter Password' />
                    <button className='mt-7 w-full text-white  border-none border-2 hover:bg-emerald-700 bg-emerald-600 rounded-full py-2 px-8'>Log in</button>
                </form>
            </div>
        </div>
    )
}

export default Login