import { useState } from "react";
import '../App.css';

function FormValues() {
    const [textvalue, setTextvalue] = useState("");
    return (
        <>
            <div className="container form">
                <div className="form-input">
                    <input type="text" value={textvalue} onChange={(e) => setTextvalue(e.target.value)} />
                </div>
                <div>
                    <p>Current input text value : {textvalue}</p>
                </div>
            </div>
        </>
    );
}

export default FormValues;