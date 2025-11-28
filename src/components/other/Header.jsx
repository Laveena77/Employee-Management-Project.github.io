import React from 'react'

const Header = ({ changeUser, data }) => {

  const logOutUser = () => {
    localStorage.setItem('loggedInUser', '')
    changeUser('') // Reset user in App.jsx
  }

  // Determine username: if `data` exists, it's an employee; otherwise Admin
  const username = data?.firstName || 'Admin'

  return (
    <div className='flex items-end justify-between'>
      <h1 className='text-2xl font-medium'>
        Hello <br />
        <span className='text-3xl font-semibold'>
          {username} 👋
        </span>
      </h1>

      <button 
        onClick={logOutUser} 
        className='bg-red-600 text-base font-medium text-white px-5 py-2 rounded-sm'>
        Log Out
      </button>
    </div>
  )
}

export default Header
