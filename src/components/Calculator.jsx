import { useState, useEffect } from "react";
import Display from "./Display";
import Keypad from "./Keypad";
import History from "./History";
import {
  OPERATORS,
  calculate,
  addDigit,
  addDot,
  toggleSign,
  deleteLast,
} from "../utils/calculator";
import { loadHistory, saveHistory } from "../utils/storage";

function Calculator() {
  const [text, setText] = useState("0");
  const [previous, setPrevious] = useState("");
  const [operator, setOperator] = useState("");
  const [startNew, setStartNew] = useState(false);
  const [error, setError] = useState("");
  const [history, setHistory] = useState(loadHistory);

  // هر وقت تاریخچه عوض شد، توی LocalStorage ذخیره‌اش کن
  useEffect(() => {
    saveHistory(history);
  }, [history]);

  function resetAll() {
    setText("0");
    setPrevious("");
    setOperator("");
    setStartNew(false);
  }

  function showError(message) {
    resetAll();
    setError(message);
  }

  // اضافه کردن یک محاسبه به ابتدای تاریخچه (حداکثر ۵۰ تا)
  function addToHistory(expression, result) {
    const item = { id: Date.now(), expression: expression, result: result };
    setHistory([item, ...history].slice(0, 50));
  }

  // وقتی روی یک ردیف تاریخچه کلیک می‌شه
  function handleSelectHistory(result) {
    setError("");
    setText(result);
    // اگه عملگری منتظره، نتیجه عدد دوم می‌شه. وگرنه عدد جدید شروع می‌شه
    setStartNew(operator === "");
  }

  function handleClearHistory() {
    setHistory([]);
  }

  function handleOperator(op) {
    if (operator !== "" && !startNew) {
      const result = calculate(previous, text, operator);
      if (result.error) {
        showError(result.error);
        return;
      }
      setPrevious(result);
      setText(result);
    } else {
      setPrevious(text);
    }
    setOperator(op);
    setStartNew(true);
  }

  function handleEquals() {
    if (operator === "" || startNew) {
      return;
    }
    const result = calculate(previous, text, operator);
    if (result.error) {
      showError(result.error);
      return;
    }

    // عبارت رو قبل از پاک شدن state ها بساز و ذخیره کن
    addToHistory(previous + " " + operator + " " + text, result);

    setText(result);
    setPrevious("");
    setOperator("");
    setStartNew(true);
  }

  function handleKeyPress(key) {
    setError("");

    if ("1234567890".includes(key)) {
      if (startNew) {
        setText(key);
        setStartNew(false);
      } else {
        setText(addDigit(text, key));
      }
    } else if (key === ".") {
      if (startNew) {
        setText("0.");
        setStartNew(false);
      } else {
        setText(addDot(text));
      }
    } else if (key === "+/-") {
      if (startNew && operator !== "") {
        setText("-0");
        setStartNew(false);
      } else {
        setText(toggleSign(text));
      }
    } else if (key === "DEL") {
      if (!startNew) {
        setText(deleteLast(text));
      }
    } else if (key === "AC") {
      resetAll();
    } else if (key === "=") {
      handleEquals();
    } else if (OPERATORS.includes(key)) {
      handleOperator(key);
    }
  }

  let shown = text;
  if (operator !== "") {
    shown = previous + " " + operator + (startNew ? "" : " " + text);
  }
  if (error) {
    shown = error;
  }

  return (
    <div className="flex flex-wrap items-start justify-center gap-6 p-4">
      <div className="calculator">
        <Display text={shown} />
        <Keypad onKeyPress={handleKeyPress} />
      </div>

      <History
        items={history}
        onSelect={handleSelectHistory}
        onClear={handleClearHistory}
      />
    </div>
  );
}

export default Calculator;