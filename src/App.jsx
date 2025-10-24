
import React,{useState} from 'react';
import ReactDOM from 'react-dom/client';
import './App.css';

import Keypad from './keypad'

function App(){

    let[input,setInput]=useState("")

    function handleClick(value){

        setInput(input + value)
    }

    function calculate(value){
        let outputVal=eval(input)
        setInput(outputVal)

    }

    function handleClear(){
        setInput("")
    }

    return(
       <>
       <div className='container'>
        <h1>Calculater App using reactjs</h1>
        <div className='calculator'>
            <input type="text" value={input} className='output'/>
            <Keypad handleClick={handleClick} handleClear={handleClear} calculate={calculate}></Keypad>

        </div>
       </div>
       </>
        
    )

}

export default App