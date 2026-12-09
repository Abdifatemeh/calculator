export const OPERATORS=["+","-","*","/"];
export const isOperator = (operator)=>OPERATORS.includes(operator);

export function appendDigit(tokens, digit) {
  const last = tokens[tokens.length - 1];

  if (last === undefined || isOperator(last)) {
    // آرایه خالیه یا آخری عملگره: رقم یک توکن جدید می‌شه
    return [...tokens, digit];
  } else if (last === "0") {
    // صفر اول نمی‌مونه: "0" با رقم جدید عوض می‌شه
    return [...tokens.slice(0, -1), digit];
  } else {
    // آخری یک عدده: رقم به انتهاش می‌چسبه
    return [...tokens.slice(0, -1), last + digit];
  }
}

export function appendDot(tokens) {
  const last = tokens[tokens.length - 1];

  if (last === undefined || isOperator(last)) {
        return [...tokens,"0."]
  } else if (last.includes(".")) {
        return tokens
  } else {
        return [...tokens.slice(0,-1),last+"."]
  }
}

export function appendOperator(tokens, operator) {
  const last = tokens[tokens.length - 1];

  if (last === undefined) {
    return tokens;
  } 
  else if (isOperator(last)) {
    return [...tokens.slice(0,-1), operator]
  } 
  else {
   return [...tokens, operator]
}
}