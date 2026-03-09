import quizCompleteImg from "../assets/quiz-complete.png";
import QUESTIONS from "../questions.js";
export default function Summary({userAnswers}) {
  const correctAnswers=userAnswers.filter((answer,index)=>answer===QUESTIONS[index].answers[0])
  const skippedAnswers=userAnswers.filter((answer)=>answer===null)
  const correctAnswersAmount=Math.round((correctAnswers.length/userAnswers.length)*100)
const skippedAnswersAmount=Math.round((skippedAnswers.length/userAnswers.length)*100)
const wrongAnswersAmount=100-correctAnswersAmount-skippedAnswersAmount
  return (
    <div id="summary">
      <img src={quizCompleteImg} alt="Trophy icon" />
      <h2>Quiz Completed!</h2>
      <div id="summary-stats">
        <p>
            <span className="number">{skippedAnswersAmount}%</span>
            <span className="text">skipped</span>
        </p>
                <p>
            <span className="number">{correctAnswersAmount}%</span>
            <span className="text">answered correctly</span>
        </p>
                <p>
            <span className="number">{wrongAnswersAmount}%</span>
            <span className="text">answered incorrectly</span>
        </p>
      </div>
      <ol>{userAnswers.map((answer, index)=>{
        let cssClass="user-answer";
        if(answer===null){
          cssClass+=" skipped";
        }else if(answer===QUESTIONS[index].answers[0]){
          cssClass+=" correct";
        }else{
          cssClass+=" wrong";
        }
        return(<li key={index}>
            <h3>{index+1}</h3>
            <p className="question">{QUESTIONS[index].text}</p>
            <p className={cssClass}>{answer??"Skipped"}</p>
        </li>);
        
      })}
        
      </ol>
    </div>
  );
}
