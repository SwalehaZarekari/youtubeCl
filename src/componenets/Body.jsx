import React from 'react'
import Sidebar from './Sidebar'
import MainContainer from './MainContainer'
import { Outlet } from 'react-router-dom'
import Header from './Header'

const Body = () => {
  return (
    <div>
    <Header/>
    <div className='flex'>
        <Sidebar/>
        <div className='flex-1 overflow-y-auto scrollbar-hide'>
        <Outlet/>
        </div>
    </div>
    </div>
  )
}

export default Body