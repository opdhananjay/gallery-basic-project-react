import { useEffect, useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Card from './Components/Card'

function App() {
   
  const [index, setIndex] = useState(1);
  const [response,setResponse] = useState([]);
  const [loading,setLoading] = useState(false);

  const getData = async () => {
     setLoading(true);
     const res = await fetch(`https://picsum.photos/v2/list?page=${index}&limit=10`);
     const data = await res.json();
     setResponse(data);
     setLoading(false);
  }

  useEffect(function(){
      getData();
  },[index]);

  return (
    <>
       <div className='flex gap-2 flex-wrap text-black'>
        
          <h1 className='text-center'>{index}</h1>

          {loading && <p>Loading...</p>}

          {!loading && response.length === 0 && (
            <p>No Data found</p>
          )}
          
          {!loading && 
            <Card elem={response}/>
         }
       </div>

       <div className='flex justify-center gap-6 items-center p-4'>
         <button style={{opacity:index == 1 ? 0.5:1}} onClick={()=>{ if(index > 1) { setIndex(index - 1);setResponse([]); } }}  className='bg-amber-400 text-black rounded px-4 py-2 font-semibold text-sm cursor-pointer'>Prev</button>
         <button onClick={()=>{ setResponse([]);setIndex(index + 1); }} className='bg-amber-400 text-black rounded px-4 py-2 font-semibold text-sm cursor-pointer'>Next</button>
       </div>

    </>
  )
}

export default App
