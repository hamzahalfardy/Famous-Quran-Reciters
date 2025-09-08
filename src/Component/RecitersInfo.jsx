import React, { use } from 'react'
import Cards from './Cards'
import Buttons from './Buttons'

const RecitersInfo = ({ image, name, job, country, profile }) => {


return (
  <Cards>
      <img src={image} alt={name} className="" />
      <div>
        <h2 className="text-lg font-semibold">{name}</h2>
        <p className="text-sm text-gray-600">{job}</p>
        <p className="text-sm text-gray-500">{country}</p>
        <Buttons><a href={profile} >View Profile</a>
        </Buttons>
      </div>
    
  </Cards>
        )}

export default RecitersInfo
