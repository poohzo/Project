const gameBoard = document.getElementById('game-board');
const resetBtn = document.getElementById('reset-btn');

const emojis = ['🍎', '🍌', '🍇', '🍓', '🍒', '🍍', '🥝', '🍉'];
let cards = [...emojis, ...emojis];
let flippedCards = [];
let matchedCount = 0;
let isLockBoard = false;

function shuffle(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
    return array;
}

function createCard(emoji, index) {
    const card = document.createElement('div');
    card.classList.add('card');
    card.dataset.name = emoji;
    card.dataset.index = index;

    card.innerHTML = `
        <div class="card-back">?</div>
        <div class="card-front">${emoji}</div>
    `;

    card.addEventListener('click', flipCard);
    return card;
}

function flipCard() {
    if (isLockBoard) return;
    if (this === flippedCards[0]) return;
    if (this.classList.contains('matched')) return;

    this.classList.add('flipped');
    flippedCards.push(this);

    if (flippedCards.length === 2) {
        checkMatch();
    }
}

function checkMatch() {
    isLockBoard = true;
    const [card1, card2] = flippedCards;

    if (card1.dataset.name === card2.dataset.name) {
        disableCards();
    } else {
        unflipCards();
    }
}

function disableCards() {
    setTimeout(() => {
        flippedCards[0].classList.add('matched');
        flippedCards[1].classList.add('matched');
        
        matchedCount += 2;
        resetTurn();

        if (matchedCount === cards.length) {
            alert('Congratulations! You won the game!');
        }
    }, 500);
}

function unflipCards() {
    setTimeout(() => {
        flippedCards[0].classList.remove('flipped');
        flippedCards[1].classList.remove('flipped');
        resetTurn();
    }, 1000);
}

function resetTurn() {
    flippedCards = [];
    isLockBoard = false;
}

function initGame() {
    gameBoard.innerHTML = '';
    matchedCount = 0;
    resetTurn();
    const shuffledCards = shuffle(cards);
    shuffledCards.forEach((emoji, index) => {
        const card = createCard(emoji, index);
        gameBoard.appendChild(card);
    });
}

resetBtn.addEventListener('click', initGame);

// Start game initially
initGame();
