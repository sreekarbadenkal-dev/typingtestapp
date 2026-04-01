import React, { useEffect, useState, useRef } from 'react'
import data from '../resources/test_paragraphs.json'
import { Link, useLocation, useNavigate } from 'react-router-dom';

const App = () => {
  const location = useLocation();
  const navigate = useNavigate();

  const time = location.state?.time || "15min";

  const durationMap = {
    "1min": 60,
    "5min": 5 * 60,
    "10min": 10 * 60,
    "15min": 15 * 60
  };

  const [para, setPara] = useState("");
  const [input, setInput] = useState("");
  const [style, setStyle] = useState("");
  const [currtime, setTime] = useState(durationMap[time]);
  const [highlightIndex, setIndex] = useState(-1);
  const [history, setHistory] = useState([]);
  const [isFinished, setIsFinished] = useState(false);

  const inputRef = useRef("");

  useEffect(() => {

    function generateTestParagraph(type) {
      const targetWords = {
        "1min": 35,
        "5min": 175,
        "10min": 350,
        "15min": 525
      };

      let words = [];
      const source = data[type] || data["5min"];

      while (words.length < targetWords[type]) {
        const randomPara = source[Math.floor(Math.random() * source.length)];
        words.push(...randomPara.split(" "));
      }

      return words.slice(0, targetWords[type]).join(" ");
    }

    setPara(generateTestParagraph(time));
    setHistory([]);
    setIsFinished(false);

    const totalTime = durationMap[time];

    const timer = setInterval(() => {

      setTime(prevTime => {

        if (prevTime <= 1) {
          clearInterval(timer);
          setIsFinished(true); // ✅ trigger navigation later
          return 0;
        }

        const elapsedSeconds = totalTime - prevTime;
        const minutes = elapsedSeconds / 60;

        const charCount = inputRef.current.length;

        if (minutes > 0) {
          const wpm = Math.round((charCount / 5) / minutes);

          setHistory(prev => [
            ...prev,
            { time: elapsedSeconds, wpm }
          ]);
        }

        return prevTime - 1;
      });

    }, 1000);

    return () => clearInterval(timer);

  }, [time]);

  // ✅ SAFE navigation
  useEffect(() => {
    if (isFinished) {
      navigate("/result", { state: { history } });
    }
  }, [isFinished]);

  const displayTime = () => {
    return Math.floor(currtime / 60) + ":" +
      (currtime % 60 < 10 ? "0" : "") + currtime % 60;
  };

  const handleChange = (e) => {
    let index = e.target.value.length - 1;

    if (para[index] === e.target.value[index]) {
      setStyle("text-green-500");
    } else {
      setStyle("text-red-500");
    }

    setInput(e.target.value);
    inputRef.current = e.target.value; // ✅ fix

    setIndex(index);
  };

  return (
    <div className='w-screen h-screen flex flex-col gap-8 p-4'>
      <nav className='h-1/10 bg-blue-300 rounded-lg text-3xl font-bold text-center p-4 shadow-lg flex flex-row'>
        <h1 className='w-9/10'>Typing Test</h1>
        <h1 className='w-1/10 bg-gray-400 rounded-lg text-center'>
          {displayTime()}
        </h1>
      </nav>

      <div className='h-1/2 text-2xl bg-gray-300 p-4 rounded-lg overflow-y-scroll'>
        {para.split("").map((char, index) => (
          index === highlightIndex
            ? <span key={index} className={`underline ${style}`}>{char}</span>
            : <span key={index}>{char}</span>
        ))}
      </div>

      <textarea
        className={`w-full h-1/5 text-2xl font-mono p-4 rounded-lg ${para.substring(0, input.length) === input ? 'text-green-500' : 'text-red-500'}`}
        value={input}
        onChange={handleChange}
      />

      <Link
        to="/result"
        state={{ history }}
        className='bg-blue-500 text-white p-4 rounded-lg text-center'
      >
        Submit Test
      </Link>
    </div>
  )
}

export default App;