class Endboss extends MovableObject {
  height = 400;
  width = 250;
  y = 60;
  isBlinking = false;
  visible = true; 
  blinkCount = 0; 
  isJumping = false;
  jumpStrength = 20;
  gravity = 0.8;
  velocityY = 0;
  facingDirection = 1; 

  IMAGES_WALKING = [
    'img/img_pollo_locco/img/4_enemie_boss_chicken/1_walk/G1.png',
    'img/img_pollo_locco/img/4_enemie_boss_chicken/1_walk/G2.png',
    'img/img_pollo_locco/img/4_enemie_boss_chicken/1_walk/G3.png',
    'img/img_pollo_locco/img/4_enemie_boss_chicken/1_walk/G4.png'
  ];

  constructor() {
    super().loadImage(this.IMAGES_WALKING[0]);
    this.loadImages(this.IMAGES_WALKING);
    this.x = 6500;
    this.animate();
    this.applyGravity();
  }

  animate() {
    setInterval(() => {
      this.playAnimation(this.IMAGES_WALKING);
    }, 200);
    setInterval(() => {
      this.checkPlayerDistance();
    }, 500);
  }

  applyGravity() {
    setInterval(() => {
      if (this.isAboveGround() || this.velocityY > 0) {
        this.y -= this.velocityY;
        this.velocityY -= this.gravity;
      } else {
        this.y = 60;
        this.isJumping = false;
      }
    }, 1000 / 60);
  }

  isAboveGround() {
    return this.y < 60;
  }

  checkPlayerDistance() {
    if (!world || !world.character) return;

    const distance = Math.abs(this.x - world.character.x);
    if (distance < 600 && !this.isJumping) {
      // Blickrichtung anpassen
      if (world.character.x < this.x) {
        this.facingDirection = -1; // schaut nach links
      } else {
        this.facingDirection = 1; // schaut nach rechts
      }
      this.jumpAttack();
    }
  }

  jumpAttack() {
    this.isJumping = true;
    this.velocityY = this.jumpStrength;
    if (this.facingDirection === -1) {
      this.x -= 60;
    } else {
      this.x += 60;
    }
  }

  blink() {
    if (this.isBlinking) return; 
    this.isBlinking = true;
    this.visible = false;

    setTimeout(() => {
      this.visible = true;
      this.isBlinking = false;
      this.blinkCount++;
      this.checkDespawn();
    }, 200); 
  }

  checkDespawn() {
    if (this.blinkCount >= 3) {
      this.despawn();
    }
  }

  despawn() {
    this.visible = false;
    showEndScreen();
  }

  draw(context) {
    if (this.visible) {
      context.save();
      if (this.facingDirection === 1) {
        context.translate(this.x + this.width / 2, 0);
        context.scale(-1, 1);
        context.translate(-this.x - this.width / 2, 0);
      }
      super.draw(context);
      context.restore();
    }
  }
}