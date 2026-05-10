import { useEffect } from 'react';
import { useState } from 'react';
import Cat from './components/Cat';
import fetchCats from './fetchCats.js';
import './App.css';

function App() {
  const [cat, setCat] = useState(null);

  useEffect(() => {
    async function getCat() {
      const catData = await fetchCats();
      setCat(catData);
    }
    getCat();
  }, []);

  return (
    <div className='app-container'>
      <Cat catData={cat} />
    </div>
  );
}

export default App
