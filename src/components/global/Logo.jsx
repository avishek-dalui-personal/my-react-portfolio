import React from 'react'
import { Link } from 'react-router-dom'

const Logo = () => {
  return (
    <div>
         
         <Link to='/'><img src='../images/logo.svg' className='full' alt='Logo' /></Link>
    </div>
  )
}

export default Logo
