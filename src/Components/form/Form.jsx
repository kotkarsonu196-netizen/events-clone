import React from 'react'
import './form.css'

const Form = () => {
  return (
    <>
    <form action="" className='registerForm'>
        <div className='formgroup'>
            <label htmlFor="username">Enter your name</label>
            <input type="text" name='' id='' className='inputfield' placeholder='Enter your name' />

        </div>
        <div className="formgroup">

            <label htmlFor="email">Enter your email</label>
            <input type="email" name='' id='' className='inputfiield' placeholder='xyz@gmail.com' />
        </div>

        <div className="password">
            <label htmlFor="password">Enter your password</label>
            <input type="password" name='' id='' className='inputfield' placeholder='ENTER THE PASSWORD'/>
        </div>

        <div className="confirmpassword">
            <label htmlFor="confirmpassword">Confirm password</label>
            <input type="password" name='' id='' className='inputfield' placeholder='CONFIRM PASSWORD'/>
        </div>
            
    </form>
      
    </>
  )
}

export default Form
