import React from "react";
import { useState } from "react";
import '../App.css';

function IncrementDecrement() {
    const [count, setCount] = useState(0);

    const increment = () => {
        setCount(count + 1);
    };
    const decrement = () => {
        count > 0 ? setCount(count - 1) : setCount(0);
    };

    return (
        <>
            <div className="container inc-dec">
                <p>Count : {count}</p>
                <button onClick={increment}>Increment</button>
                <button onClick={decrement}>Decrement</button>
            </div>
        </>
    );
}

export default IncrementDecrement;