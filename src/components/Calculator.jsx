import { useState } from "react";
import Display from "./Display";
import Keypad from "./Keypad";
import {
  OPERATORS,
  calculate,
  addDigit,
  addDot,
  toggleSign,
  deleteLast
} from "../utils/calculator";

function Calculator(){
  const [text,setText]=useState("0");
  const [previous, setPrevious]=useState("");
  const[operator, setOperator]=useState("");
  const[startNew, setStartNew]=useState(false);
  const[error, setError]=useState("");

  function resetAll(){
    setText("0");
    setPrevious("");
    setOperator("")
    setStartNew(false);
  }

  //create error

  function showError (message){
    resetAll()
    setError(message)
  }

  function handleOperator(op){
    if(operator !=="" && !startNew){
      const result = calculate( previous , text , operator );
      if(result.error){
        showError(result.error)
        return;
      }
      setPrevious(result);
      setText(result)
    }
    else{
      setPrevious(text)
    }
    setOperator(op);
    setStartNew(true);
  }

  //زدن = 

  function handleEquals(){
    if(operator==="" || startNew){
      return; //چیزی برای محاسبه نیست 
    }
     else{
    const result = calculate(previous , text,operator);
    if(result.error){
      showError(result.error)
      return ;
    }
    setText(result);
    setPrevious("");
    setOperator("");
    setStartNew(true)
    }
    }

// همه‌ی کلیدها به اینجا می‌رسن


  function handleKeyPress(key){

    if("1234567890".includes(key)){
      if(startNew){
        setText(key);
        setStartNew(false)
      }
      else{
        setText(addDigit(text,key))
      }
      
    }
    else if (key===".") {
        if(startNew){
          setText("0.");
          setStartNew(false)
        }
        else{setText(addDot(text))}
    }
    else if(key==="+/-"){
       if(startNew && operator !==""){
        // بعد از عملگر: شروع یک عدد منفی جدید
        setText("-0");
        setStartNew(false)
       }
        else{
      setText(toggleSign(text));
    }
    }
    else if(key==="DEL"){
      if(!startNew){
        setText(deleteLast(text))
      }
    }
    else if(key==="AC"){
      resetAll();
    }
    else if(key==="="){
      handleEquals();
    }
    else if(OPERATORS.includes(key)){
        handleOperator(key)
    }
    }
let shown =text
if (operator !== "") {
    shown = previous + " " + operator + (startNew ? "" : " " + text);
  }
  if (error) {
    shown = error;
  } 

      return(
    <div className="calculator">
      <Display text ={shown}/>
      <Keypad onKeyPress={handleKeyPress}/>
    </div>
  )
}



export default Calculator