import logo from './logo.svg';
import './App.css';
import {useState} from "react";
import {useRef} from 'react';
//react -- declarative
//javascript -- imperative


 
function App() {
  const inputRef=useRef();
  const onFocusClick = () =>{
    inputRef.current.focus();
  }

  
  return (
    <>
    <input ref={inputRef}placeholder='search....'></input>
    <button onClick={onFocusClick}>Focus on input</button>
    

      </>     
);
}

export default App;
