class Chicken extends MovableObject {
    height = 70;
    y = 360;
    isHit = false;
    blinkInterval;
    IMAGES_WALKING = [
        'img/img_pollo_locco/img/3_enemies_chicken/chicken_normal/1_walk/1_w.png',
        'img/img_pollo_locco/img/3_enemies_chicken/chicken_normal/1_walk/2_w.png',
        'img/img_pollo_locco/img/3_enemies_chicken/chicken_normal/1_walk/3_w.png'
    ];

    constructor() {
        super().loadImage('img/img_pollo_locco/img/3_enemies_chicken/chicken_normal/1_walk/1_w.png');
        this.loadImages(this.IMAGES_WALKING);
        this.x = 300 + Math.random() * 5500;
        this.speed = 0.15 + Math.random() * 0.25;
    }

    startAnimation() {
        this.walkingInterval = setInterval(() => {
            this.moveLeft();
        }, 1000 / 60);

        this.animationInterval = setInterval(() => {
            this.playAnimation(this.IMAGES_WALKING);
        }, 200);
    }

    handleStomped(callback) {
        if (this.isHit) return;
        this.isHit = true;
        clearInterval(this.walkingInterval);
        clearInterval(this.animationInterval);
        let visible = true;
        this.blinkInterval = setInterval(() => {
            this.visible = visible;
            visible = !visible;
        }, 150);
        setTimeout(() => {
            clearInterval(this.blinkInterval);
            callback(this);
        }, 1300);
    }

    draw(ctx) {
        if (this.visible !== false) {
            super.draw(ctx);
        }
    }
}