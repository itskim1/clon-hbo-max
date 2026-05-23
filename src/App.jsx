import './App.css'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Planes from './components/Planes' // 1. Importamos los planes
import Personajes from './components/Personajes'
import Estrenos from './components/Estrenos' // 1. Importamos la nueva sección

function App() {
  return (
    <div className="app-container">
      <Navbar />
      <Hero />
      <Planes /> {/* 2. Los ponemos aquí abajo */}
      <Personajes /> {/* 2. Lo agregamos aquí */}
      <Estrenos /> {/* 2. La inyectamos abajo de Personajes */}
    </div>
  )
}

export default App