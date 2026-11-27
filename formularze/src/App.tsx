import React, { useState } from 'react'


function CharacterForm(){
  function handleSubmit(event:React.SubmitEvent){
    event.preventDefault();
    if(imiePostaci.length!=0){
      
    }
    else if(imiePostaci.length>=3){

    }
    else if(imiePostaci.length<=20){

    }
    else if(rasa!="brak"){

    }
    else if(klasa!="brak"){

    }
    else if(Number.isInteger(poziom) && poziom>=1 && poziom<=100){

    }
    else if(opis.length<=200){
      
    }
    
  }
  const [imiePostaci,setImiePostaci] = useState("")
  const [rasa,setRasa] = useState("")
  const [klasa,setKlasa] = useState("")
  const [poziom,setPoziom] = useState(Number)
  const [opis,setOpis] = useState("")
  const [postacPubliczna,setPostacPubliczna] = useState(true)
  return(
    <>
    <form onSubmit={handleSubmit}>
      <label htmlFor="imie">Imię postaci</label>
      <input type="text" name="imie" id="imie" value={imiePostaci} onChange={(e)=>{setImiePostaci(e.target.value)}}/><br />
      <p id="imieBlad"></p>

      <label htmlFor="rasa">Rasa</label>
      <select name="rasa" id="rasa" value={rasa} onChange={(e)=>{setRasa(e.target.value)}}>
        <option value="brak">---Wybierz---</option>
        <option value="czlowiek">Człowiek</option>
        <option value="elf">Elf</option>
        <option value="krasnolud">Krasnolud</option>
        <option value="ork">Ork</option>
      </select><br />

      <label htmlFor="klasa">Klasa</label>
      <select name="klasa" id="klasa" value={klasa} onChange={(e)=>{setKlasa(e.target.value)}}>
        <option value="brak">---Wybierz---</option>
        <option value="wojownik">Wojownik</option>
        <option value="mag">Mag</option>
        <option value="lucznik">Łucznik</option>
      </select><br />

      <label htmlFor="poziom">Poziom</label>
      <input type="number" name="poziom" id="poziom" value={poziom} onChange={(e)=>{setPoziom(Number(e.target.value))}}/><br />

      <label htmlFor="opis">Opis</label>
      <textarea name="opis" id="opis" maxLength={200} value={opis}  onChange={(e)=>{setOpis(e.target.value)}}></textarea><br />

      <label htmlFor="postac_publiczna">Postać publiczna</label>
      <input type="checkbox" checked={postacPubliczna} onChange={(e)=>{setPostacPubliczna(!postacPubliczna)}} name="postac_publiczna" id="postac_publiczna" /><br />

      <button type="submit">Stwórz postać</button>
    </form>
    </>
  )
}

function App() {

  return (
    <>
      <CharacterForm/>
    </>
  )
}

export default App
