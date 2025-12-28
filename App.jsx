import {  useState,useEffect,useRef } from 'react'
import './App.css'

function App() {



    //Access html elemenet directky like input button div etc

  //when i button i clicked =>  cursore goes inside input box 

    const inputRef=useRef();  //input ref is the ref to input elemenet

    const  Me=() =>
    {
     inputRef.current.focus();  // inputRef.current.focus (this focus or point to input element or box)
    };                          //  .focus =>   focuses input


  return (
    <>
      <div>
       
      <h2>   i am  Aitzaz </h2>
    <input type='text' ref={inputRef} />  {/* Attach refrence to inbput */}
    <br/><br/>
    <button onClick={Me}>Focus</button>


       </div>
    </>
  )
}

export default App
