const navToggle = document.querySelector('.nav-toggle');
const navMenu = document.querySelector('.nav-menu');

const inputs = {
    primary: document.querySelector('#primaryColor'),
    secondary: document.querySelector('#secondaryColor'),
    accent: document.querySelector('#accentColor'),
    text: document.querySelector('#textColor'),
    background: document.querySelector('#backgroundColor')
};

const evaluateButton = document.querySelector('#evaluatePalette');
const previewCard = document.querySelector('#previewCard');
const scoreBox = document.querySelector('#scoreBox');

if (navToggle && navMenu) {
    navToggle.addEventListener('click', () => {
        navMenu.classList.toggle('open');
        navToggle.setAttribute('aria-expanded', navMenu.classList.contains('open'));
    });
}

function hexToRgb(hex) {
    const value = hex.replace('#', '');
    return {
        r: parseInt(value.substring(0, 2), 16),
        g: parseInt(value.substring(2, 4), 16),
        b: parseInt(value.substring(4, 6), 16)
    };
}

function luminance(hex) {
    const rgb = hexToRgb(hex);
    const channels = [rgb.r, rgb.g, rgb.b].map((channel) => {
        const value = channel / 255;
        return value <= 0.03928 ? value / 12.92 : Math.pow((value + 0.055) / 1.055, 2.4);
    });

    return (0.2126 * channels[0]) + (0.7152 * channels[1]) + (0.0722 * channels[2]);
}

function contrastRatio(colorA, colorB) {
    const lumA = luminance(colorA);
    const lumB = luminance(colorB);
    const light = Math.max(lumA, lumB);
    const dark = Math.min(lumA, lumB);
    return (light + 0.05) / (dark + 0.05);
}

function colorDistance(colorA, colorB) {
    const a = hexToRgb(colorA);
    const b = hexToRgb(colorB);
    return Math.sqrt(
        Math.pow(a.r - b.r, 2) +
        Math.pow(a.g - b.g, 2) +
        Math.pow(a.b - b.b, 2)
    );
}

function updatePreview() {
    if (!previewCard) {
        return;
    }

    previewCard.style.background = inputs.background.value;
    previewCard.style.color = inputs.text.value;
    previewCard.style.borderColor = inputs.secondary.value;

    const label = previewCard.querySelector('.preview-top span');
    const action = previewCard.querySelector('.preview-top button');
    const link = previewCard.querySelector('a');

    if (label) {
        label.style.background = inputs.secondary.value;
    }

    if (action) {
        action.style.background = inputs.accent.value;
    }

    if (link) {
        link.style.background = inputs.primary.value;
    }
}

function evaluatePalette() {
    const contrast = contrastRatio(inputs.text.value, inputs.background.value);
    const primarySecondary = colorDistance(inputs.primary.value, inputs.secondary.value);
    const primaryAccent = colorDistance(inputs.primary.value, inputs.accent.value);
    const accentBackgroundContrast = contrastRatio(inputs.accent.value, inputs.background.value);

    let points = 0;
    const comments = [];

    if (contrast >= 7) {
        points += 3;
        comments.push('Excelente contraste entre texto y fondo.');
    } else if (contrast >= 4.5) {
        points += 2;
        comments.push('Buen contraste entre texto y fondo.');
    } else {
        comments.push('El texto y el fondo necesitan mas contraste.');
    }

    if (primarySecondary >= 80) {
        points += 1;
        comments.push('Primario y secundario se diferencian bien.');
    } else {
        comments.push('Primario y secundario son demasiado parecidos.');
    }

    if (primaryAccent >= 100) {
        points += 1;
        comments.push('El acento destaca frente al color primario.');
    } else {
        comments.push('El acento deberia diferenciarse mas del primario.');
    }

    if (accentBackgroundContrast >= 3) {
        points += 1;
        comments.push('El acento puede llamar la atencion sobre el fondo.');
    } else {
        comments.push('El acento no resalta lo suficiente sobre el fondo.');
    }

    scoreBox.classList.remove('good', 'bad');

    if (points >= 5) {
        scoreBox.classList.add('good');
        scoreBox.innerHTML = `<strong>Buena combinacion</strong><span>${comments.join(' ')}</span>`;
    } else if (points >= 3) {
        scoreBox.innerHTML = `<strong>Combinacion aceptable</strong><span>${comments.join(' ')}</span>`;
    } else {
        scoreBox.classList.add('bad');
        scoreBox.innerHTML = `<strong>No es buena combinacion</strong><span>${comments.join(' ')}</span>`;
    }
}

Object.values(inputs).forEach((input) => {
    if (input) {
        input.addEventListener('input', () => {
            updatePreview();
            evaluatePalette();
        });
    }
});

if (evaluateButton) {
    evaluateButton.addEventListener('click', evaluatePalette);
}

updatePreview();
evaluatePalette();
