//import { useState } from "react";

function Child({ onChangeColor }) {

    //const [color, setColor] = useState("White");

    return (
        <>
            <div>
                <input type="text" placeholder="Enter color:" onChange={(e) => onChangeColor(e.target.value)} />
            </div>
        </>

    );
}

export default Child;