document.addEventListener('DOMContentLoaded', () => {
    const gameButtons = document.querySelectorAll('.game-button');
    const gameDisplayContainer = document.querySelector('.game-display-container');
    const gameIframe = document.getElementById('game-iframe');
    const closeGameButton = document.querySelector('.close-game-button');
    const hubContainer = document.querySelector('.hub-container');

    gameButtons.forEach(button => {
        button.addEventListener('click', () => {
            const gameSrc = button.getAttribute('data-game-src');
            if (gameSrc) {
                gameIframe.src = gameSrc;
                hubContainer.style.display = 'none';
                gameDisplayContainer.style.display = 'flex';
            }
        });
    });

    closeGameButton.addEventListener('click', () => {
        gameIframe.src = '';
        hubContainer.style.display = 'block';
        gameDisplayContainer.style.display = 'none';
    });
});
