import { useState, useEffect } from "react";

export default function QuestionTimer({ timeout, ontimeout ,mode}) {
  const [remainingTime, setRemainingTime] = useState(timeout);
  useEffect(() => {
    console.log("setting timeout");
    const time=setTimeout(ontimeout, timeout);
    return ()=>{clearTimeout(time); console.log("rower");setRemainingTime(timeout);}
  }, [ontimeout, timeout]);

  useEffect(() => {
    console.log("setting interval");
    const interval=setInterval(() => {
      setRemainingTime((prevRemainingTime) => prevRemainingTime - 100);
    }, 100);
    //return is execute when you use next time useEffect, but first return and next is code execute and another return wait for next time.
    //or when component is kill then return is execute
    return ()=>{clearInterval(interval)};
  }, []);
  return <progress id="question-time" max={timeout} value={remainingTime} className={mode}/>;
}
