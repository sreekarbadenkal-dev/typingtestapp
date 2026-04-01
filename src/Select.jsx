import React from 'react'
import { Link } from 'react-router-dom';  
const Select = () => {

  
  const [time, setTime] = React.useState(
    {
      time:"1min"
    }
  );
  const handleChange=(e)=>{
    setTime(prevTime => ({ ...prevTime, time: e.target.value }));
  }

  return (
    <div className='h-screen min-w-screen flex items-center justify-center bg-gray-100'>
          <div className='h-6/10 w-6/10 flex flex-col items-center justify-center gap-8 bg-blue-500 rounded-2xl'>
            <h1 className='text-3xl font-bold text-center p-4'>Lets take a typing test!</h1>
            <select name="time" id="time" className='p-2 rounded-lg shadow-lg bg-gray-300' onChange={handleChange}>
                <option value="1min">1 min</option>
                <option value="5min">5 min</option>
                <option value="10min">10 min</option>
                <option value="15min">15 min</option>
            </select>
            <Link to="/app" className='bg-green-500 text-white p-4 rounded-lg shadow-lg hover:bg-green-600' state={{ time: time.time }}>
              Start Test
            </Link>
          </div>
    </div>
  )
}

export default Select