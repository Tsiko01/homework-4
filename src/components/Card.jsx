import React, { useState } from 'react'

export default function Card({title, image, description}) {

    const [ showTitle, setShowTitle] = useState(true);
  
    return (

    <div className='card'>
        {showTitle && <h2>{title}</h2>}
        <img src={image} alt={title} width={'200px'} />
        <p>{description}</p>

        <button onClick={() => setShowTitle(!showTitle)}>
            გაქრობა
        </button>
      
    </div>
  )
}
