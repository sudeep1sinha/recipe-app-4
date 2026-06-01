import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import { Routes , Route } from 'react-router-dom'
import Navbar from './components/navbar'
import Home from './pages/home'
import Details from './pages/details'
import Favorites from './pages/favorites'


function App() {
  const [count, setCount] = useState(0)

  return (
    <div>
      <div className='min-h-screen p-6 bg-white text-gray-600 text-lg'>
        <Navbar />
        <Routes>
          <Route path='/' element={<Home/>} />
          <Route path='/recipe-item/:id' element={<Details/>} />
          <Route path='/favorites' element={<Favorites/>} />
        </Routes>

      </div>
    </div>
    
  )
}

export default App
