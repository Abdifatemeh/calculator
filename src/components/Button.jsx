// const keys=[
//     "+","-","*","/","+/-","DEL","AC","=","1","2","3",
//     "4","5","6","7","8","9","0","."
// ]
function Button ({label,Onclick}){
   return <button className="btn" onClick={Onclick}>{label}</button>
}
// س چرا توی Keypad فلش لازمه ولی توی Button نه؟
// توی Button: تابعی که از والد رسیده از قبل آماده است و نیازی به ورودی نداره. فقط تحویلش می‌دیم: onClick={onClick}.
// توی Keypad: تابع onKeyPress باید بدونه کدوم دکمه زده شده، یعنی به key نیاز داره. چون نمی‌شه پرانتز و ورودی نوشت (onKeyPress(key) همون لحظه اجرا می‌شه)، یک تابع فلشی می‌سازیم که اجرا رو عقب بندازه: () => onKeyPress(key).

// قاعده‌ی ساده: اگه نیاز به فرستادن ورودی داری، فلش بنویس. اگه نه، فقط اسم تابع رو بدون پرانتز بذار.

export default Button