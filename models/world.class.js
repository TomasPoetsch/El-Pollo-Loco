class World {
    character = new Character();
    level = level1;
    clouds = [new Cloud()];
    keyboard;
    camera_x = 0;
    statusBar = new StatusBar();
    coinBar = new CoinBar();
    bottleBar = new BottleBar();
    coin = new Coin();
    bottle = new Bottle();
    throwableObjects = [];
    chickenHitSound = new Audio('audio/chicken-single-alarm-call-6056.mp3');
    canThrow = true;

    constructor(canvas, keyboard) {
        this.ctx = canvas.getContext('2d');
        this.canvas = canvas;
        this.keyboard = keyboard;
        this.deathScreen = new DeathScreen(this.canvas);
        this.gameOver = false;
        this.gameOverShown = false;
        this.statusBar.setOnZeroHealth(() => this.showGameOver());
        this.totalCoins = this.level.coins.length;
        this.totalBottles = this.level.bottles.length;
        this.collectedCoins = 0;
        this.collectedBottles = 0;
        this.draw();
        this.setWorld();
        this.run();
    }

    setWorld() {
        this.character.world = this;
    }

    run() {
        setInterval(() => {
            this.checkCollisions();
            this.checkThrowObjects();
        }, 1000 / 20);
    }

    checkThrowObjects() {
        if (this.keyboard.T && this.hasBottles() && this.canThrow) {
            this.useBottle();
            let direction = this.character.otherDirection ? -1 : 1;
            let bottle = new ThrowableObject(this.character.x + 100 * direction, this.character.y + 100, direction);
            this.throwableObjects.push(bottle);
            this.canThrow = false;
            setTimeout(() => this.canThrow = true, 1500);
        }
    }

    hasBottles() {
        return this.collectedBottles > 0;
    }

    useBottle() {
        this.collectedBottles--;
        if (this.collectedBottles < 0) this.collectedBottles = 0;
        this.bottleBar.setBottles(this.collectedBottles);
    }

    checkCollisions() {
    this.checkEnemyCollisions();
    this.checkCoinCollisions();
    this.checkBottleCollisions();
}

checkEnemyCollisions() {
    this.level.enemies.forEach(enemy => {
        if (enemy instanceof Endboss) {
            this.checkThrowableObjectCollisions(enemy);
            this.handleEndbossCollision(enemy);
        } else if (enemy instanceof Chicken || enemy instanceof MiniChicken) {
            this.handleChickenCollision(enemy);
        }
    });
}

checkThrowableObjectCollisions(enemy) {
    this.throwableObjects.forEach(obj => {
        if (obj instanceof ThrowableObject && this.isObjectCollidingWithEnemy(obj, enemy)) {
            enemy.blink();
            obj.stop();
            this.throwableObjects.splice(this.throwableObjects.indexOf(obj), 1);
        }
    });
}

handleEndbossCollision(enemy) {
    if (this.character.isColliding(enemy) && !enemy.isBlinking) {
        if (!this.isStomped(enemy)) {
            this.character.hit();
            this.statusBar.setPercentage(this.character.energy);
            this.playChickenHitSound();
        }
    }
}
    
handleChickenCollision(enemy) {
    if (this.character.isColliding(enemy)) {
        if (this.isStomped(enemy) && !enemy.isHit) {
            enemy.handleStomped(removedChicken => this.removeEnemy(removedChicken));
        } else if (!enemy.isHit) {
            this.character.hit();
            this.statusBar.setPercentage(this.character.energy);
            this.playChickenHitSound();
        }
    }
}

checkCoinCollisions() {
    this.level.coins.forEach(coin => {
        if (!coin.isCollected && this.character.isColliding(coin)) {
            if (coin.collect()) {
                this.collectedCoins++;
                this.coinBar.setCoins(this.collectedCoins);
            }
        }
    });
}

checkBottleCollisions() {
    this.level.bottles.forEach(bottle => {
        if (!bottle.isCollected && this.character.isColliding(bottle)) {
            if (bottle.collect()) {
                this.collectedBottles++;
                this.bottleBar.setBottles(this.collectedBottles);
            }
        }
    });
}

    isStomped(enemy) {
        return this.character.speedY < 0 && this.character.y + this.character.height < enemy.y + 30;
    }

    removeEnemy(enemy) {
        const index = this.level.enemies.indexOf(enemy);
        if (index > -1) this.level.enemies.splice(index, 1);
    }

    playChickenHitSound() {
        this.chickenHitSound.currentTime = 0;
        this.chickenHitSound.play().catch((e) => console.warn('Sound konnte nicht abgespielt werden:', e));
    }

    draw() {
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
        this.ctx.translate(this.camera_x, 0);
        this.addObjectsToMap(this.level.backgroundObjects);
        this.ctx.translate(-this.camera_x, 0);
        this.addToMap(this.statusBar);
        this.addToMap(this.coinBar);
        this.addToMap(this.bottleBar);
        this.ctx.translate(this.camera_x, 0);
        this.addObjectsToMap(this.level.bottles);
        this.addObjectsToMap(this.level.coins);
        this.addToMap(this.character);
        this.addObjectsToMap(this.level.clouds);
        this.addObjectsToMap(this.level.enemies);
        this.addObjectsToMap(this.throwableObjects);
        this.ctx.translate(-this.camera_x, 0);

        if (this.gameOver) this.deathScreen.drawImage();

        requestAnimationFrame(() => this.draw());
    }

    addObjectsToMap(objects) {
        objects.forEach((o) => this.addToMap(o));
    }

    addToMap(mo) {
        if (mo.otherDirection) this.flipImage(mo);
        mo.draw(this.ctx);
        mo.drawFrame(this.ctx);
        if (mo.otherDirection) this.flipImageBack(mo);
    }

    flipImage(mo) {
        this.ctx.save();
        this.ctx.translate(mo.width, 0);
        this.ctx.scale(-1, 1);
        mo.x *= -1;
    }

    flipImageBack(mo) {
        mo.x *= -1;
        this.ctx.restore();
    }

    isObjectCollidingWithEnemy(obj, enemy) {
        return (
            obj.x < enemy.x + enemy.width &&
            obj.x + obj.width > enemy.x &&
            obj.y < enemy.y + enemy.height &&
            obj.y + obj.height > enemy.y
        );
    }

    showGameOver() {
        if (this.gameOverShown) return;
        this.gameOverShown = true;
        this.gameOver = true;
        console.log('💀 Game Over ausgelöst');
        this.deathScreen.showGameOver();
        const overlay = getOrCreateOverlay(this.canvas);
        styleOverlay(overlay);
        if (!overlay.querySelector('button')) {
            const btn = createNewGameButton();
            addNewGameButtonListener(btn, overlay, this.canvas);
            overlay.appendChild(btn);
        }

        overlay.style.display = 'flex';
    }
}

function getOrCreateOverlay(canvas) {
    let overlay = document.getElementById('game-overlay');
    if (!overlay) {
        overlay = document.createElement('div');
        overlay.id = 'game-overlay';
        canvas.parentNode.appendChild(overlay);
    }
    return overlay;
}

function styleOverlay(overlay) {
    overlay.classList.add('overlay');
}

function createNewGameButton() {
    const btn = document.createElement('button');
    btn.textContent = 'New Game';
    btn.classList.add('new-game-btn');
    return btn;
}

function addNewGameButtonListener(btn, overlay, canvas) {
    btn.addEventListener('click', () => {
        overlay.style.display = 'none';
        if (window.keyboard && canvas instanceof HTMLCanvasElement) {
            window.world = new World(canvas, window.keyboard);
        } else {
            location.reload();
        }
    });
}

class DeathScreen {
    constructor(canvas) {
        this.canvas = canvas;
        this.ctx = this.canvas.getContext('2d');
        this.image = new Image();
        this.image.src = 'img/img_pollo_locco/img/You won, you lost/Game over A.png';
    }

    showGameOver() {
        if (this.image.complete) this.drawImage();
        else this.image.onload = () => this.drawImage();
    }

    drawImage() {
        const scale = 0.5;
        const width = this.canvas.width * scale;
        const height = this.canvas.height * scale;
        const x = (this.canvas.width - width) / 2;
        const y = (this.canvas.height - height) / 2;
        this.ctx.drawImage(this.image, x, y, width, height);
        this.ctx.restore();
    }
}
