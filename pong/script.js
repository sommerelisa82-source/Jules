const canvas = document.getElementById('pongCanvas');
const context = canvas.getContext('2d');

canvas.width = 800;
canvas.height = 600;

// Paddle properties
const paddleWidth = 10;
const paddleHeight = 100;

// Player 1 paddle
const player = {
    x: 0,
    y: canvas.height / 2 - paddleHeight / 2,
    width: paddleWidth,
    height: paddleHeight,
    color: 'white',
    score: 0
};

// Player 2 paddle
const com = {
    x: canvas.width - paddleWidth,
    y: canvas.height / 2 - paddleHeight / 2,
    width: paddleWidth,
    height: paddleHeight,
    color: 'white',
    score: 0
};

// Ball properties
const ball = {
    x: canvas.width / 2,
    y: canvas.height / 2,
    radius: 10,
    speed: 7,
    velocityX: 5,
    velocityY: 5,
    color: 'white'
};

// Draw rectangle (for paddles)
function drawRect(x, y, w, h, color) {
    context.fillStyle = color;
    context.fillRect(x, y, w, h);
}

// Draw circle (for ball)
function drawCircle(x, y, r, color) {
    context.fillStyle = color;
    context.beginPath();
    context.arc(x, y, r, 0, Math.PI * 2, false);
    context.closePath();
    context.fill();
}

// Draw text (for score)
function drawText(text, x, y, color) {
    context.fillStyle = color;
    context.font = '75px fantasy';
    context.fillText(text, x, y);
}

// Handle player 1 movement
document.addEventListener('keydown', (event) => {
    switch(event.key) {
        case 'w':
        case 'W':
            if (player.y > 0) {
                player.y -= 25;
            }
            break;
        case 's':
        case 'S':
            if (player.y < canvas.height - player.height) {
                player.y += 25;
            }
            break;
    }
});

// Handle player 2 movement
document.addEventListener('keydown', (event) => {
    switch(event.key) {
        case 'ArrowUp':
            if (com.y > 0) {
                com.y -= 25;
            }
            break;
        case 'ArrowDown':
            if (com.y < canvas.height - com.height) {
                com.y += 25;
            }
            break;
    }
});

// Collision detection
function collision(b, p) {
    p.top = p.y;
    p.bottom = p.y + p.height;
    p.left = p.x;
    p.right = p.x + p.width;

    b.top = b.y - b.radius;
    b.bottom = b.y + b.radius;
    b.left = b.x - b.radius;
    b.right = b.x + b.radius;

    return p.left < b.right && p.top < b.bottom && p.right > b.left && p.bottom > b.top;
}

// Reset ball
function resetBall() {
    ball.x = canvas.width / 2;
    ball.y = canvas.height / 2;
    ball.velocityX = -ball.velocityX;
    ball.speed = 7;
}

// Update function
function update() {
    // Ball movement
    ball.x += ball.velocityX;
    ball.y += ball.velocityY;

    // Ball collision with top and bottom walls
    if (ball.y + ball.radius > canvas.height || ball.y - ball.radius < 0) {
        ball.velocityY = -ball.velocityY;
    }

    // Determine which paddle is being hit
    let playerPaddle = (ball.x < canvas.width / 2) ? player : com;

    // Ball collision with paddles
    if (collision(ball, playerPaddle)) {
        let collidePoint = (ball.y - (playerPaddle.y + playerPaddle.height / 2));
        collidePoint = collidePoint / (playerPaddle.height / 2);

        let angleRad = (Math.PI / 4) * collidePoint;

        let direction = (ball.x < canvas.width / 2) ? 1 : -1;
        ball.velocityX = direction * ball.speed * Math.cos(angleRad);
        ball.velocityY = ball.speed * Math.sin(angleRad);

        ball.speed += 0.1;
    }

    // Update score
    if (ball.x - ball.radius < 0) {
        com.score++;
        resetBall();
    } else if (ball.x + ball.radius > canvas.width) {
        player.score++;
        resetBall();
    }
}

// Render function
function render() {
    // Clear the canvas
    drawRect(0, 0, canvas.width, canvas.height, 'black');

    // Draw the score
    drawText(player.score, canvas.width / 4, canvas.height / 5, 'white');
    drawText(com.score, 3 * canvas.width / 4, canvas.height / 5, 'white');

    // Draw the paddles
    drawRect(player.x, player.y, player.width, player.height, player.color);
    drawRect(com.x, com.y, com.width, com.height, com.color);

    // Draw the ball
    drawCircle(ball.x, ball.y, ball.radius, ball.color);
}

// Game loop
function game() {
    update();
    render();
}

// Start the game loop
let framePerSecond = 50;
setInterval(game, 1000 / framePerSecond);
