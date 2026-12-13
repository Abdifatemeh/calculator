import { useState } from "react";
import Display from "./Display";
import Keypad from "./Keypad";

function Calculator(){
  const [text,setText]=useState("0")

  function handleKeyPress(key){

    if("1234567890".includes(key)){
      if(text==="0"){
        setText(key);
      }
      else{
        setText(text+key)
      }
    }
    }
      return(
    <div className="calculator">
      <Display text ={text}/>
      <Keypad onKeyPress={handleKeyPress}/>
    </div>
  )
}
export default Calculator