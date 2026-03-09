import image from "../assets/quiz-logo.png"
export default function Header() {
  return (
    <header>
      <img src={image} alt="This image not working." />
      <h1>QuizApp</h1>
    </header>
  );
}
