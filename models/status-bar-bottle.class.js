class BottleBar extends DrawableObject {
    IMAGES = [
        'img/img_pollo_locco/img/7_statusbars/1_statusbar/3_statusbar_bottle/blue/100.png', 
        'img/img_pollo_locco/img/7_statusbars/1_statusbar/3_statusbar_bottle/blue/80.png',  
        'img/img_pollo_locco/img/7_statusbars/1_statusbar/3_statusbar_bottle/blue/60.png',  
        'img/img_pollo_locco/img/7_statusbars/1_statusbar/3_statusbar_bottle/blue/40.png',  
        'img/img_pollo_locco/img/7_statusbars/1_statusbar/3_statusbar_bottle/blue/20.png',  
        'img/img_pollo_locco/img/7_statusbars/1_statusbar/3_statusbar_bottle/blue/0.png'    
    ];

    percentage = 0;

    constructor() {
        super();
        this.loadImages(this.IMAGES);
        this.x = 40;
        this.y = 100; 
        this.width = 200;
        this.height = 60;
        this.setPercentage(0);
    }

    setBottles(collectedBottles) {
        let percentage = collectedBottles * 20;
        if (percentage > 100) percentage = 100;
        this.setPercentage(percentage);
    }

    setPercentage(percentage) {
        if (percentage < 0) percentage = 0;
        if (percentage > 100) percentage = 100;

        this.percentage = Math.floor(percentage / 20) * 20;
        const index = this.resolveImageIndex();
        const path = this.IMAGES[index];
        this.img = this.imageCache[path];
    }

    resolveImageIndex() {
        switch (this.percentage) {
            case 100: return 0;
            case 80: return 1;
            case 60: return 2;
            case 40: return 3;
            case 20: return 4;
            case 0:
            default: return 5;
        }
    }
}