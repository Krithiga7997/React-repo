import { useState } from "react";
import Child from "./Child";

function Parent() {

    const [bgColor, setBgColor] = useState("white");

    const changeColor = (color) => {
        setBgColor(color);
    }

    return (
        <>
            <div style={{ backgroundColor: bgColor, height: "100px", padding: "20px", width: "250px", alignContent: "center", justifyContent: "center" }}>
                <h2>Parent Component</h2>
                <p>Current Color: {bgColor}</p>
                <Child onChangeColor={changeColor} />
            </div>
        </>
    );
}

export default Parent;