import Character from './domain.js';

class Game {
  start() {
    console.log('game started');
  }
}

class GameSavingData {
  // заглушка
}

function readGameSaving() {
  // заглушка
}

function writeGameSaving() {
  // заглушка
}

export default Game;
export { GameSavingData, readGameSaving, writeGameSaving };