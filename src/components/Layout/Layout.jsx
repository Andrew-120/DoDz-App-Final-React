import React from 'react'
import { Outlet } from 'react-router-dom'
import AppNavbar from './Navbar/Navbar'
import AppFooter from './Footer/Footer'


export default function Layout() {
  return (
    <>
    <main className='dark:bg-gray-900 dark:text-gray-100'>
       <AppNavbar/>

       <div className='container min-h-screen'>
        <Outlet/>
       </div>

         <AppFooter/>
    </main>     
    </>
  )
}
