   document.addEventListener('DOMContentLoaded', () => {
    // 1. Generate Flowers
    createFlowers();

    // 2. Event Listeners
    const startBtn = document.getElementById('start-btn');
    const yesBtn = document.getElementById('yes-btn');
    const noBtn = document.getElementById('no-btn');

    startBtn.addEventListener('click', goToQuestionScene);
    yesBtn.addEventListener('click', goToCelebrationScene);
    
    // Runaway No Button Logic
    noBtn.addEventListener('mouseover', moveNoButton);
    noBtn.addEventListener('touchstart', moveNoButton); // For mobile

    // Slideshow
    showSlides(slideIndex);

    // Particle Effects
    document.addEventListener('mousemove', createSparkle);

    // Poem Navigation
    document.getElementById('goto-poem-btn').addEventListener('click', goToPoemScene);
});

// Load YouTube IFrame API asynchronously
var tag = document.createElement('script');
tag.src = "https://www.youtube.com/iframe_api";
var firstScriptTag = document.getElementsByTagName('script')[0];
firstScriptTag.parentNode.insertBefore(tag, firstScriptTag);

let player;
function onYouTubeIframeAPIReady() {
    console.log("YouTube API Ready. Creating player...");
    player = new YT.Player('music-player', {
        height: '0',
        width: '0',
        videoId: 'ekzHIouo8Q4',
        playerVars: {
            'autoplay': 0, 
            'controls': 0,
            'start': 172, // 2:52
            'loop': 1, // Loop playlist
            'playlist': 'ekzHIouo8Q4',
            'origin': window.location.origin
        },
        events: {
            'onReady': onPlayerReady,
            'onError': onPlayerError
        }
    });
}

// Particle Effect
function createSparkle(e) {
    const sparkle = document.createElement('div');
    sparkle.classList.add('sparkle');
    
    // Position
    sparkle.style.left = `${e.pageX}px`;
    sparkle.style.top = `${e.pageY}px`;
    
    // Random Properties
    const size = Math.random() * 10 + 5;
    sparkle.style.width = `${size}px`;
    sparkle.style.height = `${size}px`;
    sparkle.style.background = `hsl(${Math.random() * 360}, 100%, 75%)`;
    
    document.body.appendChild(sparkle);
    
    // Cleanup
    setTimeout(() => {
        sparkle.remove();
    }, 1000);
}

// Flower Generation
function createFlowers() {
    const container = document.getElementById('flowers-container');
    const flowerCount = 50; // Increased count for continuous flow

    for (let i = 0; i < flowerCount; i++) {
        const flower = document.createElement('div');
        flower.classList.add('flower');
        
        // Random Horizontal Position
        const x = Math.random() * 100;
        
        // Random Size
        const size = Math.random() * 30 + 20; // 20px to 50px
        
        flower.style.left = `${x}%`;
        flower.style.width = `${size}px`;
        flower.style.height = `${size}px`;
        
        // Random Animation Duration (speed)
        const duration = Math.random() * 5 + 5; // 5s to 10s
        flower.style.animationDuration = `${duration}s`;
        
        // Random Animation Delay
        const delay = Math.random() * 10;
        flower.style.animationDelay = `${delay}s`;

        container.appendChild(flower);
    }
}

// Scene Switching
function goToQuestionScene() {
    document.getElementById('scene-greeting').classList.add('hidden');
    document.getElementById('scene-greeting').classList.remove('active');
    
    const questionScene = document.getElementById('scene-question');
    questionScene.classList.remove('hidden');
    setTimeout(() => {
        questionScene.classList.add('active'); // For transition effects if added
    }, 50);
}

function goToCelebrationScene() {
    document.getElementById('scene-question').classList.add('hidden');
    document.getElementById('scene-question').classList.remove('active');
    
    const celebrationScene = document.getElementById('scene-celebration');
    celebrationScene.classList.remove('hidden');
    setTimeout(() => {
        celebrationScene.classList.add('active');
    }, 50);
    
    // Play Music
    playMusic();

    // Start Slideshow Autoscroll
    startSlideshow();
}

// Runaway No Button
function moveNoButton(e) {
    e.preventDefault(); // Prevent default touch behavior
    const noBtn = document.getElementById('no-btn');
    
    // Get viewport dimensions
    const maxWidth = window.innerWidth - noBtn.offsetWidth;
    const maxHeight = window.innerHeight - noBtn.offsetHeight;
    
    // Calculate random position
    const randomX = Math.random() * maxWidth;
    const randomY = Math.random() * maxHeight;
    
    // Apply new position (using fixed positioning to move freely)
    noBtn.style.position = 'fixed';
    noBtn.style.left = `${randomX}px`;
    noBtn.style.top = `${randomY}px`;
}

// Music
function playMusic() {
    if (player && player.playVideo) {
        console.log("Playing video...");
        player.setVolume(100);
        player.playVideo();
    } else {
        console.warn("Player not ready yet.");
        // If not ready, retry once quickly
        setTimeout(() => {
            if (player && player.playVideo) player.playVideo();
        }, 500);
    }
}

function onPlayerReady(event) {
    console.log("Player initialized. Waiting for user command.");
    event.target.setPlaybackRate(0.9); // Slow down to 0.9x
}

function onPlayerError(event) {
    console.error("YouTube Player Error:", event.data);
}

// Slideshow Logic
let slideIndex = 1;
let slideInterval;

function startSlideshow() {
    if (slideInterval) clearInterval(slideInterval);
    slideIndex = 1;
    showSlides(slideIndex);
    
    // Auto scroll logic: Stop after last slide
    slideInterval = setInterval(() => {
        if (slideIndex >= 5) { // Assuming 5 slides
            clearInterval(slideInterval);
            setTimeout(showDontLeavePopup, 2000); // Wait 2s then show popup
        } else {
            plusSlides(1);
        }
    }, 3000); // 3 seconds per slide
}

function showDontLeavePopup() {
    document.getElementById('popup-dont-leave').classList.remove('hidden');
}

function goToPoemScene() {
    document.getElementById('popup-dont-leave').classList.add('hidden');
    document.getElementById('scene-celebration').classList.add('hidden');
    
    const poemScene = document.getElementById('scene-poem');
    poemScene.classList.remove('hidden');
    setTimeout(() => { poemScene.classList.add('active'); }, 50);
    
    startPoemTimer();
}

function startPoemTimer() {
    let timeLeft = 60;
    const timerElem = document.getElementById('poem-timer');
    const timerInterval = setInterval(() => {
        timeLeft--;
        if (timeLeft >= 0) timerElem.innerText = timeLeft;
        
        if (timeLeft <= 0) {
            clearInterval(timerInterval);
            showFinalPopup();
        }
    }, 1000);
}

function showFinalPopup() {
    document.getElementById('popup-final').classList.remove('hidden');
}

function plusSlides(n) {
    showSlides(slideIndex += n);
}

function currentSlide(n) {
    showSlides(slideIndex = n);
}

function showSlides(n) {
    let i;
    let slides = document.getElementsByClassName("slide");
    let dots = document.getElementsByClassName("dot");
    
    if (n > slides.length) {slideIndex = 1}    
    if (n < 1) {slideIndex = slides.length}
    
    for (i = 0; i < slides.length; i++) {
        slides[i].style.display = "none";  
    }
    for (i = 0; i < dots.length; i++) {
        dots[i].className = dots[i].className.replace(" active-dot", "");
    }
    
    slides[slideIndex-1].style.display = "block";  
    dots[slideIndex-1].className += " active-dot";
}
