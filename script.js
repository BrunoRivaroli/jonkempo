const emojiMap = {
  'pedra': '✊',
  'papel': '✋',
  'tesoura': '✌️'
}

const choiceHuman = document.getElementById('playerChoice')
const choiceMachine = document.getElementById('machineChoice')
const pointsHuman = document.getElementById('playerScore')
const pointsMachine = document.getElementById('machineScore')
const resultGame = document.querySelector('.result-message')
let myPoints = 0
let machinePoints = 0

const playHuman = (humanChoice) => {
  const emoji = emojiMap[humanChoice]
  choiceHuman.innerHTML = emoji
  const machineChoice = playMachine()
  result(humanChoice, machineChoice)
}

const playMachine = () => {
  const choices = ['pedra', 'papel', 'tesoura']
  const randomIndex = Math.floor(Math.random() * 3)
  const machineChoice = choices[randomIndex]
  choiceMachine.innerHTML = emojiMap[machineChoice]
  return machineChoice
}

function result(human, machine) {
  if (human === machine) { resultGame.innerText = "Empate" }
  else if (human === 'pedra' && machine === 'tesoura' ||
    human === 'tesoura' && machine === 'papel' ||
    human === 'papel' && machine === 'pedra') {
    myPoints++
    resultGame.innerText = "Parabens! Você Ganhou"
    pointsHuman.innerText = myPoints

  }
  else {
    machinePoints++
    resultGame.innerText = "Você Perdeu!"
    pointsMachine.innerText = machinePoints
  }
}

function newGame() {
  myPoints = 0
  machinePoints = 0
  pointsHuman.innerText = 0
  pointsMachine.innerText = 0
  choiceHuman.innerHTML = '—'
  choiceMachine.innerHTML = '—'
  resultGame.innerText = 'Faça sua escolha'
}