// ===== CURSEUR PERSONNALISÉ EN TRAÎNÉE =====
// Principe : on garde la position RÉELLE de la souris (mouseX, mouseY),
// et la position AFFICHÉE du cercle (trailX, trailY), qui rattrape la souris
// petit à petit à chaque frame -> ça crée l'effet de décalage fluide.

const trail = document.querySelector('.cursor-trail');

let mouseX = window.innerWidth / 2;
let mouseY = window.innerHeight / 2;
let trailX = mouseX;
let trailY = mouseY;

// à chaque mouvement de souris, on met à jour la position RÉELLE
document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
});

// boucle d'animation : fait "rattraper" la position du cercle vers la souris
function animateTrail() {
    // 0.15 = vitesse de rattrapage (plus petit = traînée plus longue/lente)
    trailX += (mouseX - trailX) * 0.15;
    trailY += (mouseY - trailY) * 0.15;

    trail.style.left = trailX + 'px';
    trail.style.top = trailY + 'px';

    requestAnimationFrame(animateTrail); // relance la boucle à chaque frame
}

animateTrail();
