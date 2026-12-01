import './App.css'
import './main.css'
import { MainPage } from './pages/MainPage'
import { Router } from 'react-router'

function App() {

  return (
    <section id="center">
      <MainPage/>
      <Login/>
    </section>
  )
}

export default App
