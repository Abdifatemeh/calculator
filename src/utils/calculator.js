

export const OPERATORS = ["+","-","*","/"];
// add digit to digit

export function addDigit(text,digit){
  if (text==="0"){
    return digit;
  }
  else if(text==="-0"){
    return "-" + digit;
  }
  else{
    return text +digit
  }

}

//add Dot

export function addDot(text){
  if (text.includes(".")){
    return text
  }
  else{
    return text + '.'
  }
}

//add toggleSign

export function  toggleSign(text){
   if(text.startsWith("-")){
     return text.slice(1);
   }
   else{
    return "-"+ text
   }
}

//delet last digit

export function deleteLast(text){
  if(text.length===0){
    return "0"
  }
  else if(text.length===2 && text.starsWith("-")){
    return "0"
  }
  else{
    return text.slice(0,-1);
  }
}

//calculate

export function calculate(a, b, operator) {
  const x = Number(a);
  const y = Number(b);
  let result;

  if (operator === "+") {
    result = x + y;
  } else if (operator === "-") {
    result = x - y;
  } else if (operator === "*") {
    result = x * y;
  } else if (operator === "/") {
    if (y === 0) {
      return { error: "تقسیم بر صفر ممکن نیست" };
    }
    result = x / y;
  } else {
    return { error: "عملگر نامعتبر" };
  }

  if (!Number.isFinite(result)) {
    return { error: "نتیجه نامعتبر است" };
  }
   result = Number(result.toPrecision(12));   // خط ۱: گرد کردن
  return String(result);                     // خط ۲: برگردوندن نتیجه
}