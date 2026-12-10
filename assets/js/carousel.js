/* global allMedias, photographerFiltres */

// Ouverture Carousel
let index, last, mediaEnd;
let lastFocusedElement = null;

// eslint-disable-next-line no-unused-vars
function openModalCarousel(div) { 
	lastFocusedElement = div;
  
	const carousel = document.getElementById('carousel-container');
	document.getElementById('bgc-carousel').style.display = 'block';
	carousel.style.display = 'block';

	// Masquer le background pour les lecteurs
	document.getElementById('main').setAttribute('aria-hidden', 'true');
	document.getElementById('header-photographe').setAttribute('aria-hidden', 'true');

	// Focus trap
	trapFocus(carousel);

	last = allMedias.length - 1;
	const idMediaCarousel = Number(div.getAttribute('data-id'));
  
	// Au clic sur le media , vérification correspondance id
	const mediaClick = allMedias.filter(media => media.id === idMediaCarousel)[0];
  
	// Recherche de l'index du média cliqué
	index = allMedias.map(media => media.id).indexOf(idMediaCarousel);
	createMultimedia(mediaClick);
}

// Création Carousel
function createMultimedia(mediaNeed) {
  
	// Vérification si image ou vidéo, créer la balise en conséquence
	mediaEnd = mediaNeed.image ?
		`<img src="./assets/images/photos/${photographerFiltres[0].name}/${mediaNeed.image}" alt="${mediaNeed.title}" data-id="${mediaNeed.id}"/>`
		:
		`<video src="./assets/images/photos/${photographerFiltres[0].name}/${mediaNeed.video}" controls="controls" aria-label="${mediaNeed.title}" data-id="${mediaNeed.id}" tabindex="0">
		  <track src="./assets/captions/${mediaNeed.video.replace('.mp4','.vtt')}" kind="captions" srclang="fr" label="Français">
		</video>`;

	document.querySelector('.divCarousel-multimedias').innerHTML= mediaEnd;
	document.querySelector('.carouselPhotosNames').innerHTML= `${mediaNeed.title}`;
	document.querySelector('.modalCarousel').style.display = 'block';
	document.getElementById('bgc-carousel').style.display = 'block';
}

// Fermeture Carousel
function closeModalCarousel() {
	const carousel = document.getElementById('carousel-container');
	document.getElementById('bgc-carousel').style.display = 'none';
	carousel.style.display = 'none';

	// Réactiver le background
	document.getElementById('main').setAttribute('aria-hidden', 'false');
	document.getElementById('header-photographe').setAttribute('aria-hidden', 'false');

	// Remettre le focus sur le dernier élément déclancheur
	if (lastFocusedElement) {
		lastFocusedElement.focus();
	}
}

// Boutons Next et Prev
function next(){
	// Si on arrive sur la dernière image, revenir à la première
	if (index === last) {
		index = 0; 
	}else{
		// Si non, incrémentation
		index += 1;
	}
	createMultimedia(allMedias[index]);
}

function prev() {
	// Si on est sur la première image, afficher la dernière image
	if (index === 0) {
		index = last;    
		createMultimedia(allMedias[index]);
		return; 
	}
	// Si non, décrémentation
	index -= 1;
	createMultimedia(allMedias[index]);
}

// Gérer les touches clavier (flèches gauche/droite + Escape)
document.addEventListener('keydown', function(e) {
	const carouselOpen = document.getElementById('bgc-carousel').style.display === 'block';
	if (!carouselOpen) return;

	switch(e.key) {
	case 'ArrowLeft':
		prev();
		break;
	case 'ArrowRight':
		next();
		break;
	case 'Escape':
		closeModalCarousel();
		break;
	}
});

// Création d'un “focus trap” : Lorsqu’une modale est ouverte, le focus doit rester à l’intérieur.
function trapFocus(element) {
	const focusableSelectors = 'a[href], button, textarea, input, select, [tabindex]:not([tabindex="-1"])';
	const focusableElements = Array.from(element.querySelectorAll(focusableSelectors));
	// Si aucun élément n’est focusable, on quitte la fonction (return)
	if (focusableElements.length === 0) return;

	const firstFocusable = focusableElements[0];
	const lastFocusable = focusableElements[focusableElements.length - 1];

	element.addEventListener('keydown', function(e) {
		if (e.key !== 'Tab') return; // On écoute les touches dans le conteneur et on ne fait rien si ce n’est pas Tab.

		if (e.shiftKey) { // Shift + Tab
			if (document.activeElement === firstFocusable) {
				e.preventDefault(); // empêche le focus de sortir du conteneur.
				lastFocusable.focus(); // boucle vers le dernier.
			}
		} else { // Tab
			if (document.activeElement === lastFocusable) {
				e.preventDefault();
				firstFocusable.focus(); // boucle vers le premier.
			}
		}
	});

	// Dès que la fonction est appelée, le focus est automatiquement mis sur le premier élément.
	firstFocusable.focus();
}




