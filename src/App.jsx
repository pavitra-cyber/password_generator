import { useState, useCallback, useEffect, useRef } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const [length, setLength] = useState(8);
  const [numberAllowed, setNumberAllowed] = useState(false);
  const [characterAllowed, setCharacterAllowed] = useState(false);
  const[password, setPassword] = useState("");

  //useRef hook
  const passref = useRef(null)

  const password_generator = useCallback(()=>{
    let pass = "";
    let str = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";

    if(numberAllowed) str+="1234567890";
    if(characterAllowed) str+="@#$%^&*~";

    for(let i=0; i<length; i++){
      let char = Math.floor(Math.random()*str.length + 1);
      pass += str.charAt(char)
    }

    setPassword(pass);
  }, [length, numberAllowed, characterAllowed, setPassword])

  const copyPasswordtoClipboard = useCallback(()=>{
    passref.current?.select();
    //passref.current?.setselectRange(0, 3);
    window.navigator.clipboard.writeText(password)
  },[password])
  useEffect(()=>{
    password_generator();
  },[numberAllowed, characterAllowed, length, password_generator])

  return (
    <>
      <div className='w-full max-w-md mx-auto shadow-md rounded-lg px-4 py-2 text-orange-500 bg-gray-800'>
        <h1 className='text-2xl font-bold text-center py-4 text-white'>Password Generator</h1>
        <div className='flex shadow rounded-lg overflow-hidden mb-4 p-4 w-full'>
          <input type="text" placeholder='password'value={password} readOnly 
          className='outline-none w-full py-1 px-3 rounded-md bg-white
         ' ref={passref}/>
          <button className='rounded-r-lg bg-blue-700 text-black' onClick={copyPasswordtoClipboard}>copy</button>
        </div>
        <div className='flex text-sm gap-x-2'>
          <div className='flex items-center gap-x-1'>
            <input type="range" min={6} max={100} value={length} className='cursor-pointer' onChange={(e)=>{setLength(e.target.value)}}/>
            <label htmlFor="">
              Length : {length}
            </label>
          </div>
          <div className='flex items-center gap-x-1'>
            <input type="checkbox" defaultChecked={numberAllowed} id="numberInput" onChange={()=>{setNumberAllowed((prev)=> !prev)}} />
             <label htmlFor="">numbers</label>
          </div>
          <div className='flex items-center gap-x-1'>
            <input type="checkbox" defaultChecked={characterAllowed} id="characterInput" onChange={()=>{setCharacterAllowed((prev)=> !prev)}} />
             <label htmlFor="">character</label>
          </div>
        </div>
      </div>
    </>
  )
}

export default App
