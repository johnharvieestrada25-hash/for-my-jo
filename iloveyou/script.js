const noBtn = document.getElementById('noBtn');
const yesBtn = document.getElementById('yesBtn');
const container = document.getElementById('container'); // Grab the container
const mainContent = document.getElementById('main-content');
const letter = document.getElementById('letter');

// Move No Button ONLY inside the white container
const moveButton = () => {
    // Get the size of the white container
    const containerRect = container.getBoundingClientRect();
    const btnRect = noBtn.getBoundingClientRect();

    // Calculate maximum available space inside the padding
    // We subtract the button size so it doesn't bleed over the edge
    const maxX = containerRect.width - btnRect.width - 20;
    const maxY = containerRect.height - btnRect.height - 20;

    const randomX = Math.floor(Math.random() * maxX);
    const randomY = Math.floor(Math.random() * maxY);

    noBtn.style.left = `${randomX}px`;
    noBtn.style.top = `${randomY}px`;
};

noBtn.addEventListener('mouseover', moveButton);
noBtn.addEventListener('touchstart', (e) => {
    e.preventDefault();
    moveButton();
});

// Reveal Letter
yesBtn.addEventListener('click', () => {
    mainContent.style.opacity = '0';
    setTimeout(() => {
        mainContent.style.display = 'none';
        letter.classList.remove('hidden');
        letter.classList.add('show');
        document.body.style.backgroundColor = '#ffccd5';
        createHearts(); 
    }, 500);
});

// Floating hearts logic (stays the same as before)
function createHearts() {
    for (let i = 0; i < 20; i++) {
        setTimeout(() => {
            const heart = document.createElement('div');
            heart.innerHTML = '❤️';
            heart.style.position = 'fixed';
            heart.style.left = Math.random() * 100 + 'vw';
            heart.style.top = '110vh';
            heart.style.fontSize = '25px';
            heart.style.transition = 'all 3s linear';
            document.body.appendChild(heart);

            setTimeout(() => {
                heart.style.top = '-10vh';
                heart.style.opacity = '0';
            }, 100);

            setTimeout(() => heart.remove(), 3000);
        }, i * 200);
    }
}