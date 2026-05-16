import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <section id="center">
        <div className="hero">
          <img src={heroImg} className="base" width="170" height="179" alt="" />
          <img src={reactLogo} className="framework" alt="React logo" />
          <img src={viteLogo} className="vite" alt="Vite logo" />
        </div>
        <div>
          <h1>Get started</h1>
          <p>
            Edit <code>src/App.tsx</code> and save to test <code>HMR</code>
          </p>
        </div>
        <button
          type="button"
          className="counter"
          onClick={() => setCount((count) => count + 1)}
        >
          Count is {count}
        </button>
      </section>

      <div className="ticks"></div>

      <section id="next-steps">
      <article className="booking-engine">
                    <h1>Booking Engine</h1>
                    <h3 className="asset"> Asset:</h3>
                    <h3 className="labcode"> Lab Code:</h3>
                    <h3 className="isassigned"> Status:</h3>
                    <h3 className="capacityhours"> Max hours:</h3>
                </article>
                <article className="available-asset">
                    <h1>Available assets</h1>
                    <label className="asset"> Asset:
                      <input type='text' placeholder='macbook pro 16'></input>
                    </label>
                    <label className="capacityhours"> Capacity hours:
                      <input type='number' placeholder=''></input>
                    </label>
                </article>
      </section>

      <div className="ticks"></div>
      <section id="spacer"></section>
    </>
  )
}

export default App