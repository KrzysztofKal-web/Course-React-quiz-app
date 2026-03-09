import QuestionTimer from "./QuestionTimer.jsx";
import { useState } from "react";
import Answers from "./Answers.jsx";
import QUESTIONS from "../questions.js";
export default function Question({
  index,
  onSkipAnswer,
  onSelectAnswer,
}) {
  const [answer, setAnswer] = useState({ selectedAnswer: "", isCorrect: null });
  let timer=10000;
  if(answer.selectedAnswer){
    timer=1000;
  }
  if(answer.isCorrect!==null){
    timer=2000;
  }
  function handleSelectAnswer(answer) {
    setAnswer({ selectedAnswer: answer, isCorrect: null });
    setTimeout(() => {
      setAnswer({
        selectedAnswer: answer,
        isCorrect: QUESTIONS[index].answers[0] === answer,
      });
      setTimeout(() => {
        onSelectAnswer(answer);
      }, 2000);
    }, 1000);
  }
  let answerState="";

  if(answer.selectedAnswer&&answer.isCorrect!==null){
    answerState=answer.isCorrect?"correct":"wrong";
  }else if(answer.selectedAnswer){
    answerState="answered";
  }
  return (
    <div id="question">
      {/* why key? because if key is change then component is remove and add and in this situation useeffect and state is exucute anew. 
        But if component is re-render state and useeffect is not exucute. Old state is working. Re-render is when you don't remove component.
        Only again execute. Code javascript is execute, but without state and useeffect.// Useeffect have table dependencises and when is change table,
        then useEffect tell that you can execute me and when you re-render component you use this useEffect.*/}
      <QuestionTimer key={timer} timeout={timer} ontimeout={answer.selectedAnswer===""?onSkipAnswer:null} mode={answerState}/>
      <h2>{QUESTIONS[index].text}</h2>
      <Answers
        answers={QUESTIONS[index].answers}
        answerState={answerState}
        onSelectAnswer={handleSelectAnswer}
        selectedAnswer={answer.selectedAnswer}
      />
    </div>
  );
}
