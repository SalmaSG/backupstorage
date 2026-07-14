// Flappy Bird Game

class FlappyBirdGame {
    constructor() {
        // Canvas setup
        this.canvas = document.getElementById('gameCanvas');
        this.ctx = this.canvas.getContext('2d');
        
        // Game states
        this.STATE = {
            START: 'start',
            PLAYING: 'playing',
            GAME_OVER: 'gameOver'
        };
        this.gameState = this.STATE.START;

        // Bird object
        this.bird = {
            x: 100,
            y: 300,
            width: 30,
            height: 24,
            velocity: 0,
            gravity: 0.5,
            jumpForce: -12,
            color: '#FFD700'
        };

        // Game constants
        this.pipeWidth = 80;
        this.pipeGap = 150;
        this.pipeSpeed = 5;
        this.pipeSpawnRate = 2200; // milliseconds
        this.groundHeight = 80;

        // Game variables
        this.pipes = [];
        this.score = 0;
        this.highScore = this.loadHighScore();
        this.lastPipeSpawn = Date.now();
        this.passedPipes = new Set();

        // Initialize game
        this.setupEventListeners();
        this.updateScoreDisplay();
        this.gameLoop();
    }

    setupEventListeners() {
        document.getElementById('playBtn').addEventListener('click', () => this.startGame());
        document.getElementById('restartBtn').addEventListener('click', () => this.restartGame());
        document.addEventListener('keydown', (e) => {
            if (e.code === 'Space') {
                e.preventDefault();
                this.jump();
            }
        });
        document.addEventListener('click', () => this.jump());
    }

    startGame() {
        this.gameState = this.STATE.PLAYING;
        document.getElementById('startScreen').classList.remove('show');
    }

    restartGame() {
        this.gameState = this.STATE.START;
        this.bird = {
            x: 100,
            y: 300,
            width: 30,
            height: 24,
            velocity: 0,
            gravity: 0.5,
            jumpForce: -12,
            color: '#FFD700'
        };
        this.pipes = [];
        this.score = 0;
        this.passedPipes.clear();
        this.lastPipeSpawn = Date.now();
        document.getElementById('gameOverScreen').classList.remove('show');
        this.updateScoreDisplay();
    }

    jump() {
        if (this.gameState === this.STATE.PLAYING) {
            this.bird.velocity = this.bird.jumpForce;
        } else if (this.gameState === this.STATE.START) {
            this.startGame();
        }
    }

    update() {
        if (this.gameState !== this.STATE.PLAYING) return;

        // Update bird physics
        this.bird.velocity += this.bird.gravity;
        this.bird.y += this.bird.velocity;

        // Spawn new pipes
        const now = Date.now();
        if (now - this.lastPipeSpawn > this.pipeSpawnRate) {
            this.spawnPipe();
            this.lastPipeSpawn = now;
        }

        // Update pipes
        for (let i = this.pipes.length - 1; i >= 0; i--) {
            this.pipes[i].x -= this.pipeSpeed;

            // Check if bird passed pipe
            if (!this.passedPipes.has(i) && this.bird.x > this.pipes[i].x + this.pipeWidth) {
                this.passedPipes.add(i);
                this.score++;
                this.updateScoreDisplay();
            }

            // Remove off-screen pipes
            if (this.pipes[i].x + this.pipeWidth < 0) {
                this.pipes.splice(i, 1);
                this.passedPipes.delete(i);
            }
        }

        // Check collisions
        if (this.checkCollision()) {
            this.gameOver();
        }
    }

    spawnPipe() {
        const minHeight = 50;
        const maxHeight = this.canvas.height - this.groundHeight - this.pipeGap - minHeight;
        const topHeight = Math.random() * (maxHeight - minHeight) + minHeight;

        this.pipes.push({
            x: this.canvas.width,
            topHeight: topHeight,
            bottomHeight: this.canvas.height - this.groundHeight - topHeight - this.pipeGap
        });
    }

    checkCollision() {
        // Check collision with ground
        if (this.bird.y + this.bird.height >= this.canvas.height - this.groundHeight) {
            return true;
        }

        // Check collision with ceiling
        if (this.bird.y < 0) {
            return true;
        }

        // Check collision with pipes
        for (let pipe of this.pipes) {
            // Check top pipe
            if (this.bird.x < pipe.x + this.pipeWidth &&
                this.bird.x + this.bird.width > pipe.x &&
                this.bird.y < pipe.topHeight) {
                return true;
            }

            // Check bottom pipe
            if (this.bird.x < pipe.x + this.pipeWidth &&
                this.bird.x + this.bird.width > pipe.x &&
                this.bird.y + this.bird.height > this.canvas.height - this.groundHeight - pipe.bottomHeight) {
                return true;
            }
        }

        return false;
    }

    gameOver() {
        this.gameState = this.STATE.GAME_OVER;

        if (this.score > this.highScore) {
            this.highScore = this.score;
            this.saveHighScore();
        }

        document.getElementById('finalScore').textContent = this.score;
        document.getElementById('finalHighScore').textContent = this.highScore;
        document.getElementById('gameOverScreen').classList.add('show');
    }

    draw() {
        // Clear canvas with gradient background
        const gradient = this.ctx.createLinearGradient(0, 0, 0, this.canvas.height);
        gradient.addColorStop(0, '#87CEEB');
        gradient.addColorStop(1, '#E0F6FF');
        this.ctx.fillStyle = gradient;
        this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);

        // Draw ground
        this.ctx.fillStyle = '#8B7355';
        this.ctx.fillRect(0, this.canvas.height - this.groundHeight, this.canvas.width, this.groundHeight);

        // Draw grass line
        this.ctx.strokeStyle = '#228B22';
        this.ctx.lineWidth = 3;
        this.ctx.beginPath();
        this.ctx.moveTo(0, this.canvas.height - this.groundHeight);
        this.ctx.lineTo(this.canvas.width, this.canvas.height - this.groundHeight);
        this.ctx.stroke();

        // Draw bird
        this.drawBird();

        // Draw pipes
        this.drawPipes();

        // Draw score (in-game)
        if (this.gameState === this.STATE.PLAYING) {
            this.ctx.fillStyle = 'white';
            this.ctx.font = 'bold 24px Arial';
            this.ctx.strokeStyle = 'black';
            this.ctx.lineWidth = 3;
            this.ctx.strokeText(this.score, 20, 40);
            this.ctx.fillText(this.score, 20, 40);
        }
    }

    drawBird() {
        // Draw bird as a simple circle with eyes
        this.ctx.fillStyle = this.bird.color;
        this.ctx.beginPath();
        this.ctx.arc(
            this.bird.x + this.bird.width / 2,
            this.bird.y + this.bird.height / 2,
            this.bird.width / 2,
            0,
            Math.PI * 2
        );
        this.ctx.fill();

        // Draw eye
        this.ctx.fillStyle = 'white';
        this.ctx.beginPath();
        this.ctx.arc(
            this.bird.x + this.bird.width / 2 + 5,
            this.bird.y + this.bird.height / 2 - 3,
            4,
            0,
            Math.PI * 2
        );
        this.ctx.fill();

        // Draw pupil
        this.ctx.fillStyle = 'black';
        this.ctx.beginPath();
        this.ctx.arc(
            this.bird.x + this.bird.width / 2 + 6,
            this.bird.y + this.bird.height / 2 - 3,
            2,
            0,
            Math.PI * 2
        );
        this.ctx.fill();
    }

    drawPipes() {
        this.ctx.fillStyle = '#228B22';
        this.ctx.strokeStyle = '#1a6b1a';
        this.ctx.lineWidth = 2;

        for (let pipe of this.pipes) {
            // Draw top pipe
            this.ctx.fillRect(pipe.x, 0, this.pipeWidth, pipe.topHeight);
            this.ctx.strokeRect(pipe.x, 0, this.pipeWidth, pipe.topHeight);

            // Draw bottom pipe
            const bottomPipeY = this.canvas.height - this.groundHeight - pipe.bottomHeight;
            this.ctx.fillRect(pipe.x, bottomPipeY, this.pipeWidth, pipe.bottomHeight);
            this.ctx.strokeRect(pipe.x, bottomPipeY, this.pipeWidth, pipe.bottomHeight);
        }
    }

    updateScoreDisplay() {
        document.getElementById('score').textContent = this.score;
        document.getElementById('highScore').textContent = this.highScore;
    }

    saveHighScore() {
        localStorage.setItem('flappyBirdHighScore', this.highScore);
    }

    loadHighScore() {
        const saved = localStorage.getItem('flappyBirdHighScore');
        return saved ? parseInt(saved) : 0;
    }

    gameLoop() {
        this.update();
        this.draw();
        requestAnimationFrame(() => this.gameLoop());
    }
}

// Initialize game when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    document.getElementById('startScreen').classList.add('show');
    new FlappyBirdGame();
});
