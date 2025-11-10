let canvas;
let world;
let keyboard = new Keyboard();

function init() {
    canvas = document.getElementById('canvas');
    world = new World(canvas, keyboard);


    world.level.enemies.forEach(enemy => {
           if (enemy instanceof Chicken || enemy instanceof MiniChicken) {
            enemy.startAnimation(); 
        }
    });
}

const handleKeyEvent = (e, isKeyDown) => {
  const keyMap = {
    39: 'RIGHT',
    37: 'LEFT',
    38: 'UP',
    40: 'DOWN',
    32: 'SPACE',
    65: 'A',
    87: 'W',
    68: 'D',
    84: 'T'
  };

  const keyName = keyMap[e.keyCode];
  if (keyName) {
    keyboard[keyName] = isKeyDown;
  }
};

window.addEventListener("keydown", (e) => handleKeyEvent(e, true));
window.addEventListener("keyup", (e) => handleKeyEvent(e, false));