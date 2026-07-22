import React , {useState} from "react";
//about usestate -- ?
function Counter () {
    //State to store our current count
    const [count, setCount] = useState(0);
    const handleIncriment =() => {
        setCount(prevCount => prevCount + 1);
    }
    const handleDecriment = () => {
        setCount(prevCount => prevCount - 1);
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
                <button onClick={handleDecriment}> - </button>
                <button onClick={handleIncriment}> + </button>
                <button onClick={handleResetCount}>Reset</button>
            </div>
        </div>
    )
}

export default Counter