const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');

const player = {
    x: canvas.width / 2,
    y: canvas.height - 50,
    width: 20,
    height: 20,
    color: 'white',
    speed: 5,
    img: new Image(),
    bullets: []
};

player.img.src = 'assets/player.png';

function drawPlayer() {
    ctx.drawImage(player.img, player.x, player.y, player.width, player.height);
}

function drawBullet(bullet) {
    ctx.fillStyle = 'white';
    ctx.fillRect(bullet.x, bullet.y, bullet.width, bullet.height);
}

function drawEnemies() {
    enemies.forEach(enemy => {
        ctx.drawImage(enemy.img, enemy.x, enemy.y, enemy.width, enemy.height);
    });
}

function updateGame() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    drawPlayer();
    drawEnemies();
    player.bullets.forEach(bullet => drawBullet(bullet));
    updateBullets();
    updateEnemies();
    checkCollisions();
}

function updateBullets() {
    player.bullets = player.bullets.filter(bullet => bullet.y > 0);
    player.bullets.forEach(bullet => bullet.y -= 5);
}

function updateEnemies() {
    enemies.forEach(enemy => {
        enemy.y += 2;
        if (enemy.y > canvas.height) {
            enemies.splice(enemies.indexOf(enemy), 1);
        }
    });
    spawnEnemies();
}

function spawnEnemies() {
    if (Math.random() < 0.02) {
        const enemy = {
            x: Math.random() * (canvas.width - 20),
            y: -20,
            width: 20,
            height: 20,
            color: 'red',
            img: new Image()
        };
        enemy.img.src = 'assets/enemy.png';
        enemies.push(enemy);
    }
}

function checkCollisions() {
    player.bullets.forEach(bullet => {
        enemies.forEach(enemy => {
            if (
                bullet.x < enemy.x + enemy.width &&
                bullet.x + bullet.width > enemy.x &&
                bullet.y < enemy.y + enemy.height &&
                bullet.y + bullet.height > enemy.y
            ) {
                enemies.splice(enemies.indexOf(enemy), 1);
                player.bullets.splice(player.bullets.indexOf(bullet), 1);
            }
        });
    });
}

function gameLoop() {
    updateGame();
    requestAnimationFrame(gameLoop);
}

window.addEventListener('keydown', (e) => {
    switch (e.key) {
        case 'ArrowUp':
            player.y -= player.speed;
            break;
        case 'ArrowDown':
            player.y += player.speed;
            break;
        case 'ArrowLeft':
            player.x -= player.speed;
            break;
        case 'ArrowRight':
            player.x += player.speed;
            break;
        case ' ':
            player.bullets.push({
                x: player.x + player.width / 2 - 2,
                y: player.y,
                width: 4,
                height: 10
            });
            break;
    }
});

let enemies = [];

gameLoop();
