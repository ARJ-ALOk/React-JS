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