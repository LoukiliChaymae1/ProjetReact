// ?ex1 seance 8
// import React, { useState } from 'react'
// import './App.css';
// import ChercheBar from './components/chercheBar';
// import ResultatList from './components/resultatList';
// const list=[
// {nom:"banane",type:"fruit"},
// {nom:"orange",type:"fruit"},
// {nom:"pomme",type:"fruit"},
// {nom:"raisins",type:"fruit"},
// {nom:"kiwi",type:"fruit"},
// {nom:"tomate",type:"legume"},
// {nom:"carotte",type:"legume"},
// {nom:"pomme de terre",type:"legume"},
// {nom:"navet",type:"legume"},
// {nom:"poivron",type:"legume"}
// ]
// export default function App() {
// const [type,setType]=useState('')
// const [resultas,setResultas]=useState([])
// function onChercheSubmitApp(type){ 
// setType(type)
// setResultas(list.filter((item)=>item.type.toUpperCase()==type))
// }
// return (
//     <div className='App'>
//         <h1>Composant App</h1>
//         <ChercheBar onChercheSubmit ={onChercheSubmitApp}/>//!props function not attribut
//         <div>
//             <p>le type:<span style={{color:"rgb(36,44,33)",fontWeight:"bold"}}>{type}</span></p>
//         </div>
//         <ResultatList resultats={resultas}/>
//         </div>
//         );
//     }
    
//?ex2 seance 6
import React from "react";
import JeuDe from "./components/JeuDe";

export default function App() {
  return (
    <div>
      <h2 style={{ textAlign: "center" }}>🎲 Atelier 1 : Réalisation du jeu de Dé</h2>
      <JeuDe cache={4} />
    </div>
  );
}
