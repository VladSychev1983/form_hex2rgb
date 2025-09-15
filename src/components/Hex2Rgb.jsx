import React from "react";
import { useState } from "react";

function Hex2RGB () {
    const [hexColor, setHexColor] = useState('');
    const [rgbColor, setRgbColor] = useState('');

    const isValidHexColor =(hex) => {
        const hexRegex = /^#?([0-9a-fA-F]{3}|[0-9a-fA-F]{6})$/;
        return hexRegex.test(hex);
    }
    
    const convertHexToRgb = (hex) => {
        const clearHex = hex.startsWith('#') ? hex.slice(1) : hex;

        if (clearHex.length === 6 ) {
            const r = parseInt(clearHex.substring(0, 2), 16);
            const g = parseInt(clearHex.substring(2, 4), 16);
            const b = parseInt(clearHex.substring(4, 6), 16);
            if(isValidHexColor(hex)) {
                document.body.style.background = hex;
                return `rgb(${r},${g},${b})`;
            } else {
                document.body.style.background = '#FF0000';
                return `Ошибка!`
            }  
              }
         return () => {
         //set default background color
         document.body.style.background = '';
         }
    }
    const handleChange = (event) => {
        const hexInputValue = event.target.value;
        setHexColor(hexInputValue);
        setRgbColor(convertHexToRgb(hexInputValue));
    }
    return (
        <div className="form-container">
        <div className="myForm">
            <input type="text" 
            value={hexColor} 
            onChange={handleChange}
            placeholder="Enter hex here (#FF0000)"
            />
            <div className="rgb-result">
            <p>{rgbColor}</p> </div> </div>
            </div>
    );
}
export default Hex2RGB;

