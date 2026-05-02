// --- CONFIGURATION ---
// Remplace par la date de ton choix (Format: YYYY-MM-DD HH:MM:SS)
const targetDate = new Date("2026-05-03 02:00:00").getTime();

const messagePerso = "Jessie, on dit que le code est une suite de zéros et de uns, mais pour moi, chaque ligne de ce projet est un mot que je n'osais pas te dire. J'ai voulu construire cet espace numérique juste pour nous, un endroit où le temps s'arrête enfin. J'espère que cette petite attention te fera sourire, car c'est de loin ma plus belle réussite.";

// --- LOGIQUE DU COMPTE À REBOURS ---
const timer = setInterval(function() {
    const now = new Date().getTime();
    const distance = targetDate - now;

    // Calculs de temps
    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((distance % (1000 * 60)) / 1000);

    // Affichage
    document.getElementById("days").innerText = days.toString().padStart(2, '0');
    document.getElementById("hours").innerText = hours.toString().padStart(2, '0');
    document.getElementById("minutes").innerText = minutes.toString().padStart(2, '0');
    document.getElementById("seconds").innerText = seconds.toString().padStart(2, '0');

    // Si le compte à rebours est fini
    if (distance < 0) {
        clearInterval(timer);
        revealSurprise();
    }
}, 1000);

// --- RÉVÉLATION ---
function revealSurprise() {
    const countdown = document.getElementById("countdown-section");
    const surprise = document.getElementById("surprise-section");

    countdown.classList.add("opacity-0");
    
    setTimeout(() => {
        countdown.classList.add("hidden");
        surprise.classList.remove("hidden");
        // Petit délai pour l'animation d'entrée
        setTimeout(() => {
            surprise.classList.replace("opacity-0", "opacity-100");
            typeWriter();
        }, 100);
    }, 1000);
}

// --- EFFET D'ÉCRITURE MACHINE ---
let i = 0;
function typeWriter() {
    if (i < messagePerso.length) {
        document.getElementById("typed-text").innerHTML += messagePerso.charAt(i);
        i++;
        setTimeout(typeWriter, 40); // Vitesse d'écriture
    }
}

// --- MUSIQUE ---
function playMusic() {
    const music = document.getElementById("bg-music");
    music.play();
}