import React, { useEffect, useState } from 'react';
import RecitersInfo from './RecitersInfo';

const Reciters = () => {
  const [reciterData, setReciterData] = useState([]);

  useEffect(() => {
    fetch('Reciters.json')
      .then((res) => res.json())
      .then((data) => setReciterData(data))
      .catch((error) => console.error('Error fetching reciter data:', error));
  }, []);

  return (
    <>
      <h1>Famous Reciters</h1>
      <div className='flex '>
        {reciterData.map(({ image, name, job, country, profile }) => (
          <RecitersInfo
            key={name}
            image={image}
            name={name}
            job={job}
            country={country}
            profile={profile}
          />
        ))}
      </div>
    </>
  );
};

export default Reciters;
