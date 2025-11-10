function showEndScreen() {
    const endImage = new Image();
    endImage.src = 'img/img_pollo_locco/img/You won, you lost/You win B.png';
    endImage.onload = () => {
        const overlay = getOrCreateEndOverlay();
        setOverlayStyle(overlay);
        setImageProperties(endImage);
        displayEndImage(overlay, endImage);
        const btn = createNewGameButton();
        addEndButtonListener(btn, overlay);
        overlay.appendChild(btn);
        overlay.style.display = 'flex';
        overlay.style.flexDirection = 'column';
    };
}

function getOrCreateEndOverlay() {
    let overlay = document.getElementById('endScreenOverlay');
    const canvas = document.getElementById('canvas');
    if (!overlay) {
        overlay = document.createElement('div');
        overlay.id = 'endScreenOverlay';
        overlay.classList.add('end-screen-overlay');
        canvas.parentElement.appendChild(overlay);
        const container = canvas.parentElement;
        if (window.getComputedStyle(container).position === 'static') {
            container.style.position = 'relative';
        }
        const updateOverlayPosition = () => {
            overlay.style.top = canvas.offsetTop + 'px';
            overlay.style.left = canvas.offsetLeft + 'px';
            overlay.style.width = canvas.offsetWidth + 'px';
            overlay.style.height = canvas.offsetHeight + 'px';  };
        updateOverlayPosition();
        window.addEventListener('resize', updateOverlayPosition);
    }
    return overlay;
}

function setOverlayStyle(overlay) {
    const canvas = document.getElementById('canvas');
    Object.assign(overlay.style, {
        position: 'absolute',
        top: canvas.offsetTop + 'px',
        left: canvas.offsetLeft + 'px',
        width: canvas.offsetWidth + 'px',
        height: canvas.offsetHeight + 'px',
        display: 'none',
        justifyContent: 'center',
        alignItems: 'center',
        pointerEvents: 'auto',
        backgroundColor: 'rgba(0,0,0,0.6)',
        zIndex: '1000',
    });
}

function setImageProperties(img) {
    img.style.maxWidth = '80%';
    img.style.maxHeight = '80%';
    img.style.objectFit = 'contain';
}

function displayEndImage(overlay, img) {
    overlay.innerHTML = '';
    overlay.appendChild(img);
}

function createNewGameButton() {
    const btn = document.createElement('button');
    btn.textContent = 'New Game';
    Object.assign(btn.style, {
        marginTop: '20px',
        padding: '15px 30px',
        fontSize: '24px',
        cursor: 'pointer',
        border: 'none',
        borderRadius: '10px',
        backgroundColor: '#28a745',
        color: 'white',
        boxShadow: '0px 4px 6px rgba(0,0,0,0.3)',
        transition: 'all 0.2s ease'
    });

    btn.addEventListener('mouseenter', () => {
        btn.style.backgroundColor = '#218838';
        btn.style.transform = 'scale(1.05)';
        btn.style.boxShadow = '0px 6px 10px rgba(0,0,0,0.4)';
    });
    btn.addEventListener('mouseleave', () => {
        btn.style.backgroundColor = '#28a745';
        btn.style.transform = 'scale(1)';
        btn.style.boxShadow = '0px 4px 6px rgba(0,0,0,0.3)';
    });
    return btn;
}

function addEndButtonListener(btn, overlay) {
    btn.addEventListener('click', () => {
        overlay.style.display = 'none';
        const canvas = document.getElementById('canvas');

        if (window.world && window.keyboard) {
            window.world = new World(canvas, window.keyboard);
        } else {
            console.warn('⚠️ world oder keyboard nicht gefunden, lade Seite neu.');
            location.reload();
        }
    });
}
