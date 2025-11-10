    class Lose extends World {
        constructor(canvas, keyboard) {
            super(canvas, keyboard);
            this.deathScreen = new DeathScreen(this.canvas);
            this.statusBar.setOnZeroHealth(() => {
                this.showGameOver();
            });
        }

        showGameOver() {
            this.gameOver = true;
            console.log('💀 Game Over ausgelöst');
            this.deathScreen.showGameOver();
        }
    }

    class DeathScreen {
        constructor(canvas) {
            this.canvas = canvas;
            this.ctx = this.canvas.getContext('2d');
            this.image = new Image();
            this.image.src = 'img/img_pollo_locco/img/You won, you lost/Game over A.png';
        }

        showGameOver() {
            if (this.image.complete) {
                this.drawImage();
            } else {
                this.image.onload = () => this.drawImage();
            }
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
