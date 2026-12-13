import  Button  from "./Button"

const KEYS=[
    "+","-","*","/","+/-","DEL","AC","=","1","2","3",
    "4","5","6","7","8","9","0","."
]
function Keypad({onKeyPress}){
    return(
    <  div className="keypad">{
            KEYS.map((key)=>
        <Button key={key} label={key} onClick={()=>onKeyPress(key)}></Button>)
    }</div>
    ); 
}
export default Keypad