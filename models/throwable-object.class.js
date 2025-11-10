class ThrowableObject extends MovableObject {

  images = [
    'img/img_pollo_locco/img/6_salsa_bottle/bottle_rotation/1_bottle_rotation.png',
    'img/img_pollo_locco/img/6_salsa_bottle/bottle_rotation/2_bottle_rotation.png',
    'img/img_pollo_locco/img/6_salsa_bottle/bottle_rotation/3_bottle_rotation.png',
    'img/img_pollo_locco/img/6_salsa_bottle/bottle_rotation/4_bottle_rotation.png'
  ];

  currentImageIndex = 0;
  animationInterval;
  movementInterval;
    direction; 

  constructor(x, y, direction = 1) {
    super();
    this.loadImage(this.images[this.currentImageIndex]);
    this.x = x;
    this.y = y;
    this.height = 60;
    this.width = 50;
     this.direction = direction; 
    this.throw();
    this.animate();
  }

  throw() {
    this.speedY = 25;
    this.applyGravity();

    this.animationInterval = setInterval(() => {
      this.currentImageIndex = (this.currentImageIndex + 1) % this.images.length;
      this.loadImage(this.images[this.currentImageIndex]);
    }, 100);
  }

  animate() {
    this.movementInterval = setInterval(() => {
      this.x += 10 * this.direction; 
    }, 25);
  }

  stop() {
    clearInterval(this.animationInterval);
    clearInterval(this.movementInterval);
  }
}