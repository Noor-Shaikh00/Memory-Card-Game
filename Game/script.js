
const board = document.getElementById('game-board');
const movesCounter = document.getElementById('moves');
const timerDisplay = document.getElementById('timer');
const starsDisplay = document.getElementById('stars');
const restartBtn = document.getElementById('restart');
const confettiCanvas = document.getElementById('confetti-canvas');

let cards = ['💎','💍','🔮','💎','💍','🔮','🌟','🌈','🌟','🌈','💖','💖',
             '🍀','🍀','🪐','🪐','✨','✨','🌙','🌙','🔥','🔥','🌸','🌸',
             '🍓','🍓','🍌','🍌','🍇','🍇','🍉','🍉','🍎','🍎','🍒','🍒', '❤️','❤️','👀','👀','💀','💀']; // 36 cards
let flippedCards = [];
let matchedCards = [];
let moves = 0;
let stars = 3;
let timer = 0;
let timerInterval;

// Shuffle cards
cards.sort(() => 0.5 - Math.random());

// Create cards
cards.forEach(symbol => {
    const card = document.createElement('div');
    card.classList.add('card');
    card.dataset.symbol = symbol;
    card.addEventListener('click', flipCard);
    board.appendChild(card);
});

// Timer
// function startTimer(){
//     timerInterval = setInterval(()=>{
//         timer++;
//         timerDisplay.textContent = timer;
//     }, 1000);
// }

function startTimer(){
    timerInterval = setInterval(()=>{
        timer++;
        let minutes = Math.floor(timer / 60);
        let seconds = timer % 60;
        let timeStr = `${minutes.toString().padStart(2,'0')}:${seconds.toString().padStart(2,'0')}`;
        timerDisplay.textContent = timeStr;

        // Blink effect in last 10 seconds for fun
        if(timer < 50) timerDisplay.classList.remove('blink'); 
        if(timer >= 50) timerDisplay.classList.add('blink'); // last 10 sec of first minute
    }, 1000);
}

// Flip card
function flipCard(e){
    const card = e.target;
    if(!timerInterval) startTimer();

    if(flippedCards.length < 2 && !card.classList.contains('flipped')){
        card.classList.add('flipped');
        card.textContent = card.dataset.symbol;
        flippedCards.push(card);

        if(flippedCards.length === 2){
            moves++;
            movesCounter.textContent = moves;
            updateStars();
            checkMatch();
        }
    }
}

// Update star rating
function updateStars(){
    if(moves > 36) stars = 2;
    if(moves > 48) stars = 1;
    starsDisplay.textContent = '⭐'.repeat(stars);
}

// Check match
function checkMatch(){
    const [card1, card2] = flippedCards;
    if(card1.dataset.symbol === card2.dataset.symbol){
        matchedCards.push(card1, card2);
        flippedCards = [];
        if(matchedCards.length === cards.length){
            setTimeout(()=> winGame(), 500);
        }
    } else {
        setTimeout(()=>{
            card1.classList.remove('flipped');
            card2.classList.remove('flipped');
            card1.textContent = '';
            card2.textContent = '';
            flippedCards = [];
        }, 800);
    }
}

// Win game
function winGame(){
    clearInterval(timerInterval);
    launchConfetti();
    setTimeout(()=> alert(`🎉 You won in ${moves} moves, time: ${timer}s, stars: ${stars}`), 200);
}

// Restart
restartBtn.addEventListener('click', ()=> location.reload());

// ================== Confetti ==================
function launchConfetti(){
    const confetti = confettiCanvas.getContext('2d');
    const W = confettiCanvas.width = window.innerWidth;
    const H = confettiCanvas.height = window.innerHeight;
    const pieces = [];
    const numPieces = 200;

    for(let i=0;i<numPieces;i++){
        pieces.push({
            x: Math.random()*W,
            y: Math.random()*H,
            r: Math.random()*6+4,
            d: Math.random()*numPieces,
            color: `hsl(${Math.random()*360},100%,50%)`,
            tilt: Math.random()*10-10,
            tiltAngleIncremental: Math.random()*0.07+0.05,
            tiltAngle: 0
        });
    }

    let angle = 0;
    function draw(){
        confetti.clearRect(0,0,W,H);
        pieces.forEach(p=>{
            confetti.beginPath();
            confetti.lineWidth = p.r/2;
            confetti.strokeStyle = p.color;
            confetti.moveTo(p.x+p.tilt+ p.r/4, p.y);
            confetti.lineTo(p.x+p.tilt, p.y+p.tilt+p.r/4);
            confetti.stroke();
        });
        update();
    }

    function update(){
        angle += 0.01;
        pieces.forEach(p=>{
            p.tiltAngle += p.tiltAngleIncremental;
            p.y += (Math.cos(angle+p.d)+1+p.r/2)/2;
            p.x += Math.sin(angle);
            p.tilt = Math.sin(p.tiltAngle)*15;
            if(p.y > H) p.y = -10;
            if(p.x > W) p.x = 0;
        });
    }

    function anim(){
        draw();
        requestAnimationFrame(anim);
    }

    anim();
}

// Show “Developed by Noor Shaikh” with animation
const devText = document.getElementById('developer');
devText.style.display = 'block';
setTimeout(()=> devText.classList.add('show'), 100); // slide-in effect



// const board = document.getElementById('game-board');
// const movesCounter = document.getElementById('moves');
// const restartBtn = document.getElementById('restart');

// let cards = ['🍎','🍌','🍇','🍓','🍎','🍌','🍇','🍓'];
// let flippedCards = [];
// let matchedCards = [];
// let moves = 0;

// Shuffle function
// cards.sort(() => 0.5 - Math.random());

// Create card elements
// cards.forEach(symbol => {
//     const card = document.createElement('div');
//     card.classList.add('card');
//     card.dataset.symbol = symbol;
//     card.addEventListener('click', flipCard);
//     board.appendChild(card);
// });

// Flip card function
// function flipCard(e){
//     const card = e.target;
//     if(flippedCards.length < 2 && !card.classList.contains('flipped')){
//         card.classList.add('flipped');
//         card.textContent = card.dataset.symbol;
//         flippedCards.push(card);

//         if(flippedCards.length === 2){
//             moves++;
//             movesCounter.textContent = moves;
//             checkMatch();
//         }
//     }
// }

// Check for match
// function checkMatch(){
//     const [card1, card2] = flippedCards;
//     if(card1.dataset.symbol === card2.dataset.symbol){
//         matchedCards.push(card1, card2);
//         flippedCards = [];
//         if(matchedCards.length === cards.length){
//             setTimeout(() => alert(`🎉 You won in ${moves} moves!`), 100);
//         }
//     } else {
//         setTimeout(() => {
//             card1.classList.remove('flipped');
//             card2.classList.remove('flipped');
//             card1.textContent = '';
//             card2.textContent = '';
//             flippedCards = [];
//         }, 800);
//     }
// }

// Restart Game
// restartBtn.addEventListener('click', () => location.reload());