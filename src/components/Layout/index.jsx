import React from 'react'
import HeaderBlog from '../HeaderBlog'
import { Outlet } from 'react-router-dom'
import { Toaster } from 'react-hot-toast'

const Layout = () => {
  return (
    <>
      <Toaster position='top-right' toastOptions={{duration: 4000}}/>
      <HeaderBlog />
      <main div className='container mx-auto py-12 px-4'>
        <Outlet />
      </main>
    </>
  )
}

export default Layout
