import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const [count, setCount] = useState(0)
  const [ans, setAns] = useState(0)

  {/*Operations*/}
  function handleSum() {
    setAns(Number(num1) + Number(num2));
  }
  function handleRest() {
    setAns(Number(num1) + Number(num2));
  }
  function handleProd() {
    setAns(Number(num1) + Number(num2));
  }
  function handleDiv() {
    setAns(Number(num1) + Number(num2));
  }
  function handlePer() {
    setAns(Number(num1)*(Number(num2)/ Number(100)))
  }

  {/* NUMBERS*/ }

  function handleOne() {
    setAns(Number("1"));
  }
  function handleTwo() {
    setAns(Number("2"));
  }
  function handleThree() {
    setAns(Number("3"));
  }
  function handleFour() {
    setAns(Number("4"));
  }
  function handleFive() {
    setAns(Number("5"));
  }
  function handleSix() {
    setAns(Number("6"));
  }
  function handleSeven() {
    setAns(Number("7"));
  }
  function handleEight() {
    setAns(Number("8"));
  }
  function handleNine() {
    setAns(Number("9"));
  }
  function handleZ() {
    setAns(Number("0"));
  }

  function handleEqual() {
    setAns(setAns);
  }



  return (
    <>
 
      <h1></h1>
      <div className="row1">
        <button type="button" onClick={handleDiv}>
        C 
        </button>
       <button type="button" onClick={handleDiv}>
        /
        </button> 
        <button type="button" onClick={handleProd}>
        X
        </button> 

        <button type="button" onClick={handleRest}>
        DEL
        </button> 
 
         
        <p>
  
        <code>-----------------------------</code>
        </p>
      </div>

      {/* TWO  */}

      <div className="row2">
      <button type="button" onClick={handleSeven}>
        7 
      </button>
       <button type="button" onClick={handleEight}>
        8
        </button> 
        <button type="button" onClick={handleNine}>
        9
        </button> 
        

        <button type="button" onClick={handleSum}>
        +
        </button>  
         
        <p>
        </p>
      </div>

       {/* Three  */}
      <div className="row3">
        <button type="button" onClick={handleDiv}>
        6
        </button>
       <button type="button" onClick={handleDiv}>
        5
        </button> 
        <button type="button" onClick={handleProd}>
        4
        </button> 
        
        <button type="button" onClick={handleRest}>
        -
        </button> 

         
        <p>

        </p>
      </div>

       {/* FOUR  */}
      <div className="row4">
        <button type="button" onClick={handleDiv}>
        3
        </button>
       <button type="button" onClick={handleDiv}>
        2
        </button> 
        <button type="button" onClick={handleProd}>
        1
        </button> 
        <button type="button" onClick={handlePer}>
        %
        </button> 

      </div>

       {/* FIVE  */}
      <div className="row5">
        <button type="button" onClick={handleZ}>
        0
        </button>
      </div>
      <div className="equal">
       <button type="button" onClick={handleEqual}>
        =
        </button> 
      </div>


      <p className="read-the-docs">
        Click on the Vite and React logos to learn more
      </p>
    </>
  )
}

export default App
