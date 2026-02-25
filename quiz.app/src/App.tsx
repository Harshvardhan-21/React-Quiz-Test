import React, { useState } from "react";
import "./App.css";

function App() {

  const questions = [
    { question:"React kis language par based hai?", options:["Python","JavaScript","Java","PHP"], answer:"JavaScript"},
    { question:"React ko kis company ne banaya?", options:["Google","Facebook","Amazon","Microsoft"], answer:"Facebook"},
    { question:"React me state hook?", options:["useFetch","useState","useData","useAPI"], answer:"useState"},
    { question:"React me HTML likhne ko?", options:["XML","JSX","HTML5","TSX"], answer:"JSX"},
    { question:"Component type?", options:["Class","Function","Both","None"], answer:"Both"},
    { question:"React DOM ka use?", options:["Database","UI Update","API","Server"], answer:"UI Update"},
    { question:"Props kya pass karte?", options:["Data","CSS","Server","DB"], answer:"Data"},
    { question:"React ek ___ library hai", options:["Backend","Frontend","OS","Database"], answer:"Frontend"},
    { question:"Hooks kab use hote?", options:["Class","Function Component","CSS","HTML"], answer:"Function Component"},
    { question:"React extension?", options:[".java",".jsx",".py",".php"], answer:".jsx"},

    { question:"Virtual DOM kya karta?", options:["Fast Update","Delete File","Store Data","Server Run"], answer:"Fast Update"},
    { question:"React Router ka use?", options:["Routing","Styling","Database","Hosting"], answer:"Routing"},
    { question:"Event handling example?", options:["onClick","clickMe","run","execute"], answer:"onClick"},
    { question:"List render method?", options:["loop","map()","filter","find"], answer:"map()"},
    { question:"State update function?", options:["setState","update","modify","change"], answer:"setState"},
    { question:"React create command?", options:["npm react","create-react","npx create-react-app","react start"], answer:"npx create-react-app"},
    { question:"React styling options?", options:["CSS","Inline","Module","All"], answer:"All"},
    { question:"Single Page Application?", options:["SPA","API","DOM","MPA"], answer:"SPA"},
    { question:"React data flow?", options:["Two Way","One Way","Random","None"], answer:"One Way"},
    { question:"React main purpose?", options:["UI Build","Database","Server","OS"], answer:"UI Build"}
  ];

  const [currentQuestion, setCurrentQuestion] = useState<number>(0);
  const [score, setScore] = useState<number>(0);
  const [showScore, setShowScore] = useState<boolean>(false);

  const handleAnswer = (option:string) => {

    if(option === questions[currentQuestion].answer){
      setScore(score + 1);
    }

    const next = currentQuestion + 1;

    if(next < questions.length){
      setCurrentQuestion(next);
    } else {
      setShowScore(true);
    }
  };

  const restartQuiz = () => {
    setCurrentQuestion(0);
    setScore(0);
    setShowScore(false);
  };

  return (
    <div className="app">
      <div className="quiz-card">

        <h1 className="title">🚀 React Quiz App</h1>

        {showScore ? (
          <div>
            <h2 className="score">
              Your Score: {score}/{questions.length}
            </h2>

            <button
              className="restart-btn"
              onClick={restartQuiz}
            >
              Restart Quiz
            </button>
          </div>
        ) : (
          <div>
            <h2 className="question">
              {questions[currentQuestion].question}
            </h2>

            {questions[currentQuestion].options.map((opt,index)=>(
              <button
                key={index}
                className="option-btn"
                onClick={()=>handleAnswer(opt)}
              >
                {opt}
              </button>
            ))}
          </div>
        )}

      </div>
    </div>
  );
}

export default App;