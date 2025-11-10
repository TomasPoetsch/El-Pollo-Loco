class Endboss extends MovableObject {
  height = 400;
  width = 250;
  y = 60;
  isBlinking = false;
  visible = true; 
  blinkCount = 0; 
  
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
  }

  animate() {
    setInterval(() => {
      this.playAnimation(this.IMAGES_WALKING);
    }, 200);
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
      super.draw(context);
    }
  }
}