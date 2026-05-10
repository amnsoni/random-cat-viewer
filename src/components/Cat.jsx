import React from 'react'

const Cat = ({catData}) => {
  console.log(catData);
  
  // Handle loading state
  if (!catData) {
    return <div className='cat-container'>Loading...</div>;
  }
  
  return (
    <div className='cat-container'>
        <h1>{catData.name}</h1>
        <img src={catData.image} alt={catData.name} />
        <p>{catData.description}</p>
        <p><strong>Temperament:</strong> {catData.temperament}</p>
        <p><strong>Origin:</strong> {catData.origin}</p>
        <p><strong>Alt Names:</strong> {catData?.alt_names}</p>
    </div>
  )
}

export default Cat;

// image, name, terperament, origin, description, alt_names,