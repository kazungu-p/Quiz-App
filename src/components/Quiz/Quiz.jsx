import React, { useRef, useState } from "react";
import "./Quiz.css"
import data from "../../assets/data";

function Quiz(){

    const [index, setIndex] = useState(0);
    const [lock, setLock] = useState(false);
    const [score, setScore] = useState(0);
    const [result, setResult] = useState(false);

    const option1 = useRef(null);
    const option2 = useRef(null);
    const option3 = useRef(null);
    const option4 = useRef(null);

    let option_array = [option1, option2, option3, option4];

    const question = data[index];

    function checkAnswer(e, ans){
        if (!lock){
            if(question.Ans === ans){
                e.target.classList.add("correct");
                setScore(prev => prev + 1);
            } else {
                e.target.classList.add("wrong");
                option_array[question.Ans - 1].current.classList.add("correct");
            }
            setLock(true);
        }
    }

    function next() {
        if (lock){
            if(index ===data.length -1){
                setResult(true);
                return 0;            }
            option_array.forEach(opt => {
                opt.current.classList.remove("correct");
                opt.current.classList.remove("wrong");
            });

            setIndex(prev => prev + 1);
            setLock(false);
        }
    }
    function reset(){
        setIndex(0);
        setScore(0);
        setLock(false);
        setResult(false);
    }

    return(
        <div className="container">
            <h1>Quiz App</h1>
            <hr />
            {result? <></>: <>
            <h2>{index + 1}. {question.Question}</h2>
            <ul>
                <li ref={option1} onClick={(e)=>checkAnswer(e, 1)}>{question.Option1}</li>
                <li ref={option2} onClick={(e)=>checkAnswer(e, 2)}>{question.Option2}</li>
                <li ref={option3} onClick={(e)=>checkAnswer(e, 3)}>{question.Option3}</li>
                <li ref={option4} onClick={(e)=>checkAnswer(e, 4)}>{question.Option4}</li>
            </ul>
            <button onClick={next}>Next</button>
            <div className="index">Question {index+1} of {data.length}</div>
            
            </>}
            {result?<><h2>You got {score} out of {data.length}</h2>
            <button onClick={reset}>Reset</button></>: <></>}
          
        </div>
    )
}

export default Quiz;
