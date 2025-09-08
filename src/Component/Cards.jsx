import React from 'react'

const Cards = ({children}) => {
  return (
    <div className="flex-row justify-center items-center rounded-md shadow-lg p-4 m-auto gap-16 min-w-[20rem] max-h-96 overflow-hidden">
      {children}
    </div>
  )
}

export default Cards
