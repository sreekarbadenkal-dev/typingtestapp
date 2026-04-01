import React from 'react'
import { useLocation, Link } from 'react-router-dom';
import {
  LineChart, Line, XAxis, YAxis, Tooltip, CartesianGrid
} from 'recharts';

const Result = () => {

  const location = useLocation();
  const history = location.state?.history || [];

  const data = history;

  const currentWPM = history.length
    ? history[history.length - 1].wpm
    : 0;

  const avgWPM = history.length
    ? Math.round(
        history.reduce((a, b) => a + b.wpm, 0) / history.length
      )
    : 0;

  return (
    <div className="h-screen flex flex-col items-center justify-center bg-gray-100 gap-6">

      <h1 className="text-3xl font-bold">Typing Result</h1>

      <LineChart width={700} height={300} data={data}>
        <CartesianGrid />
        <XAxis dataKey="time" />
        <YAxis />
        <Tooltip />
        <Line type="monotone" dataKey="wpm" />
      </LineChart>

      <div className="bg-blue-500 text-white p-6 rounded-xl shadow-lg text-xl flex gap-6">
        <span>⚡ Current: {currentWPM}</span>
        <span>📊 Average: {avgWPM}</span>
      </div>

      <Link to="/" className="bg-green-500 text-white px-6 py-3 rounded-lg">
        Try Again
      </Link>

    </div>
  );
};

export default Result;