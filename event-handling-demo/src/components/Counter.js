import React, { useState } from "react";
import CounterButton from "./CounterButton";

function Counter() {
    const [count, setCount] = useState(0);
// METHOD 1 : HANDLING BY DIIFERENT AMOUNT, WHEN WE CALL THIS FUNCTION WE NEED TO USE AERROW FUNCITON () => BEFORE IT.
    const handleAmountBy = (Amount) => {
        setCount(prevCount => prevCount+Amount);
    }

    // METHOD 2 : HIGHER ORDER FUNCTION APPROACH.
    const changeHandler =(Amount)=> {
        return ()=>{
             setCount(prevCount => prevCount+Amount)};
    };

    const handleResetCount = () => {
        setCount(0);
    };

    return (
        <div style={{ textAlign: "center", padding: "20px" }}>
            <h2>Counter with custom amounts</h2>
            <div style={{ fontSize: "2rem", margin: "20px", color : Counter < 0 ? "red" :"black"}}>Count: {count}</div>
            <div>
                <div>
                    <CounterButton onButtonClick={
                    ()=> handleAmountBy(1)}
                    color="lightgreen"> 
                    +1
                </CounterButton>
                <CounterButton onButtonClick={
                    ()=> handleAmountBy(5)}
                    color="green"> 
                    +5
                </CounterButton>
                <CounterButton onButtonClick={
                    ()=> handleAmountBy(10)}
                    color="darkgreen"> 
                    +10
                </CounterButton>
                </div>
                
                <div> 
                    <CounterButton onButtonClick={
                        ()=> handleAmountBy(-1)} 
                        color="orange"> 
                        -1
                    </CounterButton>
                    <CounterButton onButtonClick={
                        ()=> handleAmountBy(-5)}   
                        color="red"> 
                        -5
                    </CounterButton>
                    <CounterButton onButtonClick={
                        ()=> handleAmountBy(-10)}
                        color="darkred"> 
                        -10
                    </CounterButton>
                </div>
                
                <div style={{margin: "20px"}}>
                    <CounterButton onButtonClick={
                        handleResetCount}
                        color="gray"> 
                        Reset
                    </CounterButton>
                    <CounterButton onButtonClick={
                        changeHandler(25)}
                        color="purple"> 
                        +25
                    </CounterButton>
                </div>
                
            </div>
        </div>
    );
}

export default Counter;