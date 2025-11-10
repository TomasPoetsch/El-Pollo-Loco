class Coin extends DrawableObject {
    IMAGES = [
        'img/img_pollo_locco/img/8_coin/coin_1.png',
    ];

    isCollected = false;

    constructor(x) {
        super();
        this.imageCache = {};
        this.loadImages(this.IMAGES, () => {
            this.setPercentage(0);
        });
        this.x = x !== undefined ? x : 270;
        this.y = 270;
        this.width = 200;
        this.height = 200;
    }

    loadImages(images, callback) {
        let loadedCount = 0;
        images.forEach((path) => {
            const img = new Image();
            img.src = path;
            img.onload = () => {
                this.imageCache[path] = img;
                loadedCount++;
                if (loadedCount === images.length) {
                    callback();
                }
            };
        });
    }

    setPercentage(percentage) {
        this.percentage = percentage;
        const path = this.IMAGES[this.resolveImageIndex()];
        this.img = this.imageCache[path];
    }

    resolveImageIndex() {
        return 0;
    }

    draw(context) {
        if (this.img && this.img.complete && !this.isCollected) {
            context.drawImage(this.img, this.x, this.y, this.width, this.height);
        }
    }

    collect() {
        if (!this.isCollected) {
            this.isCollected = true;
            return true;
        }
        return false;
    }
}