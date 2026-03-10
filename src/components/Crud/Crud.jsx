import { useState, useEffect } from 'react';
import { Card } from '../Card/Card';

export const Crud  = () => {
const [inputName, setInputName]=useState (' ')
const [inputImage, setInputImage]= useState(' ')
const [digimons, setDigimons]=useState ([])
 useEffect(() => {
    const getDigimon = async () => {
     try {
      await fetch(`https://digi-api.com/api/v1/digimon?pageSize=10`)
        .then((res) => res.json())
        .then((digimons) => setDigimons(digimons.content));
    } catch (error) {
      console.log(error);
    }
    };

    getDigimon();

  }, [digimons]);
 const createDigimon = (e) => {
    e.preventDefault();
    setDigimons([...digimons, { digimon: inputName, image: inputImage }]);
  };
       const deleteDigimon = (id) => {
     const digimonsFiltered = users.filter((_, index) => index !== id);
    setDigimons(digimonsFiltered);
  };
  return (
    <>

    <form>
        <input
          type="text"
          placeholder="Nombre"
          onChange={(e) => setInputName(e.target.value)}
        />
        <input
          type="url"
          placeholder="URL"
          onChange={(e) => setInputImage(e.target.value)}
        />
        <button onClick={(e) => createDigimon(e)}>Crear</button>
      </form>
      {digimons.map((digimon, index) => (
        <Card
          digimon={digimon}
          index={index}
          deleteDigimon={deleteDigimon}
        />
      ))}


    </>
  );
}