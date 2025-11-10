const level1 = new Level(
  [
    new Chicken(),
    new Chicken(),
    new Chicken(),
    new Chicken(),
    new Chicken(),
    new Chicken(),
    new Chicken(),
    new Chicken(),
    new Chicken(),
    new MiniChicken(),
    new MiniChicken(),
    new MiniChicken(),
    new MiniChicken(),
    new MiniChicken(),
    new MiniChicken(),
    new MiniChicken(),
    new Endboss()
  ],
  [
    new Cloud()
  ],
  [
    new BackgroundObject('img/img_pollo_locco/img/5_background/layers/air.png', -720),
    new BackgroundObject('img/img_pollo_locco/img/5_background/layers/3_third_layer/2.png', -720),
    new BackgroundObject('img/img_pollo_locco/img/5_background/layers/2_second_layer/2.png', -720),
    new BackgroundObject('img/img_pollo_locco/img/5_background/layers/1_first_layer/2.png', -720),

    new BackgroundObject('img/img_pollo_locco/img/5_background/layers/air.png', 0),
    new BackgroundObject('img/img_pollo_locco/img/5_background/layers/3_third_layer/1.png', 0),
    new BackgroundObject('img/img_pollo_locco/img/5_background/layers/2_second_layer/1.png', 0),
    new BackgroundObject('img/img_pollo_locco/img/5_background/layers/1_first_layer/1.png', 0),

    new BackgroundObject('img/img_pollo_locco/img/5_background/layers/air.png', 720),
    new BackgroundObject('img/img_pollo_locco/img/5_background/layers/3_third_layer/2.png', 720),
    new BackgroundObject('img/img_pollo_locco/img/5_background/layers/2_second_layer/2.png', 720),
    new BackgroundObject('img/img_pollo_locco/img/5_background/layers/1_first_layer/2.png', 720),

    new BackgroundObject('img/img_pollo_locco/img/5_background/layers/air.png', 720 * 2),
    new BackgroundObject('img/img_pollo_locco/img/5_background/layers/3_third_layer/1.png', 720 * 2),
    new BackgroundObject('img/img_pollo_locco/img/5_background/layers/2_second_layer/1.png', 720 * 2),
    new BackgroundObject('img/img_pollo_locco/img/5_background/layers/1_first_layer/1.png', 720 * 2),

    new BackgroundObject('img/img_pollo_locco/img/5_background/layers/air.png', 720 * 3),
    new BackgroundObject('img/img_pollo_locco/img/5_background/layers/3_third_layer/2.png', 720 * 3),
    new BackgroundObject('img/img_pollo_locco/img/5_background/layers/2_second_layer/2.png', 720 * 3),
    new BackgroundObject('img/img_pollo_locco/img/5_background/layers/1_first_layer/2.png', 720 * 3),

    new BackgroundObject('img/img_pollo_locco/img/5_background/layers/air.png', 720 * 4),
    new BackgroundObject('img/img_pollo_locco/img/5_background/layers/3_third_layer/1.png', 720 * 4),
    new BackgroundObject('img/img_pollo_locco/img/5_background/layers/2_second_layer/1.png', 720 * 4),
    new BackgroundObject('img/img_pollo_locco/img/5_background/layers/1_first_layer/1.png', 720 * 4),

    new BackgroundObject('img/img_pollo_locco/img/5_background/layers/air.png', 720 * 5),
    new BackgroundObject('img/img_pollo_locco/img/5_background/layers/3_third_layer/2.png', 720 * 5),
    new BackgroundObject('img/img_pollo_locco/img/5_background/layers/2_second_layer/2.png', 720 * 5),
    new BackgroundObject('img/img_pollo_locco/img/5_background/layers/1_first_layer/2.png', 720 * 5),

    new BackgroundObject('img/img_pollo_locco/img/5_background/layers/air.png', 720 * 6),
    new BackgroundObject('img/img_pollo_locco/img/5_background/layers/3_third_layer/1.png', 720 * 6),
    new BackgroundObject('img/img_pollo_locco/img/5_background/layers/2_second_layer/1.png', 720 * 6),
    new BackgroundObject('img/img_pollo_locco/img/5_background/layers/1_first_layer/1.png', 720 * 6),

    new BackgroundObject('img/img_pollo_locco/img/5_background/layers/air.png', 720 * 7),
    new BackgroundObject('img/img_pollo_locco/img/5_background/layers/3_third_layer/2.png', 720 * 7),
    new BackgroundObject('img/img_pollo_locco/img/5_background/layers/2_second_layer/2.png', 720 * 7),
    new BackgroundObject('img/img_pollo_locco/img/5_background/layers/1_first_layer/2.png', 720 * 7),

    new BackgroundObject('img/img_pollo_locco/img/5_background/layers/air.png', 720 * 8),
    new BackgroundObject('img/img_pollo_locco/img/5_background/layers/3_third_layer/1.png', 720 * 8),
    new BackgroundObject('img/img_pollo_locco/img/5_background/layers/2_second_layer/1.png', 720 * 8),
    new BackgroundObject('img/img_pollo_locco/img/5_background/layers/1_first_layer/1.png', 720 * 8),

    new BackgroundObject('img/img_pollo_locco/img/5_background/layers/air.png', 720 * 9),
    new BackgroundObject('img/img_pollo_locco/img/5_background/layers/3_third_layer/2.png', 720 * 9),
    new BackgroundObject('img/img_pollo_locco/img/5_background/layers/2_second_layer/2.png', 720 * 9),
    new BackgroundObject('img/img_pollo_locco/img/5_background/layers/1_first_layer/2.png', 720 * 9),
  ],
  [
    new Coin(270),
    new Coin(770),
    new Coin(1270),
    new Coin(1580),
    new Coin(1800),
    new Coin(2380),
    new Coin(2880),
    new Coin(3280),
    new Coin(3300),
    new Coin(3700),
    new Coin(4000),
    new Coin(4300),
    new Coin(4500)
  ],

  [
    new Bottle(500),
    new Bottle(1000),
    new Bottle(1400),
    new Bottle(1700),
    new Bottle(2100),
    new Bottle(2300),
    new Bottle(2700),
    new Bottle(3500),
    new Bottle(3800),
    new Bottle(4200),
    new Bottle(4700),
    new Bottle(4900),
    new Bottle(5000)

  ]
);