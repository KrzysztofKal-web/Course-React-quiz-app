import { useRef } from "react";
export default function Answers({answers, answerState, onSelectAnswer,selectedAnswer}) {
  const shuffleAnswers = useRef();
  console.log("execute");
  if (!shuffleAnswers.current) {
    shuffleAnswers.current = [...answers];
    shuffleAnswers.current.sort(() => Math.random() - 0.5);
  }

  return (
    <ul id="answers">
      {shuffleAnswers.current.map((answer) => {
        const isSelected=selectedAnswer===answer;
        let cssClasses = "";
if(answerState==="answered"&&isSelected){
cssClasses="selected";
}
if((answerState==="correct"||answerState==="wrong")&& isSelected){
cssClasses=answerState;
}
        return (
          <li className="answer" key={answer}>
            <button className={cssClasses} onClick={() => onSelectAnswer(answer) } disabled={answerState!==""}>
              {answer}
            </button>
          </li>
        );
      })}
    </ul>
  );
}
