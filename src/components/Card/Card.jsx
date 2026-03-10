import { useState } from 'react';

export const Card = ({ index, digimon, deleteDigimon, image }) => {
  return (
    <div key={index}>
      <h2>{digimon.name}</h2>
      <p>{index}</p>
      <img src={image} alt="imagen Digimon" />
      <button onClick={() => deleteDigimon(index)}>Eliminar</button>
    </div>
  );
};