import React from 'react';
import Game from './components/Game';
import './App.css';

function App() {
  return (
    <div className="App">
      <header>
        <h1> BALLOON POP GAME</h1>
        <p>¡Revienta la mayor cantidad de globos en 30 segundos!</p>
      </header>
      <Game />
    </div>
  );
}

export default App;