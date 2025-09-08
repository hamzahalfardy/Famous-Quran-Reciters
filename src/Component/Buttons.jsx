import React from 'react'

const Buttons = ({children}) => {
  return (
    <div className="flex justify-center rounded w-40 p-4 items-center">
      <button className='bg-lime-400 text-white rounded border-none'>{children}</button>
    </div>
  )
}

export default Buttons
