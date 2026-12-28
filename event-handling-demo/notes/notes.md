Guidance for AI --- AI need to explain all the codes and all the words perpectly using a simple word and simple english 
--- AI need to mark down Importent codes and features which are necessary to remember

this is the most basic event handling program in react, here firstly impport react and them write the following code 

import React from "react";

function BasicEvents(){

    const handleClick = () => {
        alert('Button was clicked!') # this is main function which handles the event like click api calls etc. {EXPLAIN THE CODE}
    };


    return (
        <div>
            <h2>BasicEvents Handling </h2>
            <button onClick={handleClick}>Click Me!</button>
        </div>
    )
}

export default BasicEvents


now this code is used to handle the multiple events and a good example of basic of event handling 
import React from "react";

function BasicEvents(){

    const handleClick = () => {
        alert('Button was clicked!')
    };
    const handleMouseEnter = () => {
        console.log("mouse entered the button!")
    };
    const handleMouseLeave = () => {
        console.log('Mouse left the button!')
    };
    const handleInputchange = (event) => {
        console.log('Input value :' ,event.target.value)
    };

    return (
        <div>
            <h2>multiple events </h2>
            <button onClick={handleClick}
                    onMouseEnter={handleMouseEnter}
                    onMouseLeave={handleMouseLeave}
                    >hover and Click Me!</button>
            <br/>
            <input
                type="text"
                onChange={handleInputchange}
                placeholder="Type something and watch the console"/>
        </div>
    )
    
}

export default BasicEvents

--we are going to create a interactive counter

import React , {useState} from "react";
//about usestate -- ?
function Counter () {
    //State to store our current count
    const [count, setCount] = useState(0);
    const handleIncriment =() => {
        setCount(count + 1);
    }
    const handleDecriment = () => {
        setCount(count - 1);
    }
    const handleResetCount = () => {
        setCount(0);
    }
    
    
    return (
        <div style={{textAlign:'center', padding:'20px'}}>
            <h2>Interactive Counter</h2>
            <div style={{fontSize:'2rem',margin:'20px'}}>
                Count : {count}
            </div>
            <div>
                <button onClick={handleIncriment}> + </button>
                <button onClick={handleDecriment}> - </button>
                <button onClick={handleResetCount}>Reset</button>
            </div>
        </div>
    )
}

export default Counter



now we write these handlers in more proffession way

import React, { useState } from "react";
import CounterButton from "./CounterButton";

function Counter() {
    const [count, setCount] = useState(0);

    const handleIncrement = () => {
        setCount((prevCount) => prevCount + 1);
    };

    const handleDecrement = () => {
        setCount((prevCount) => prevCount - 1);
    };

    const handleResetCount = () => {
        setCount(0);
    };

    const handleDoubleIncrement = () => {
        setCount((prevCount) => prevCount + 2);
    };

    return (
        <div style={{ textAlign: "center", padding: "20px" }}>
            <h2>Interactive Counter</h2>
            <div style={{ fontSize: "2rem", margin: "20px" }}>Count: {count}</div>
            <div>
                <CounterButton onButtonClick={handleDecrement} color="green">-</CounterButton>
                <CounterButton onButtonClick={handleIncrement} color="orange">+</CounterButton>
                <CounterButton onButtonClick={handleDoubleIncrement} color="orange">+2</CounterButton>
                <CounterButton onButtonClick={handleResetCount} color="red">Reset</CounterButton>
            </div>
        </div>
    );
}

export default Counter;

Now we want a button which can incriment by different amount


