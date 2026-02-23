// Créer et injecter l'overlay au chargement de chaque page
(function () {
    'use strict';

    // Ne pas afficher sur les pages d'extension Chrome
    if (window.location.protocol === 'chrome-extension:') return;

    // Configuration par défaut
    const config = {
        gradient: `linear-gradient(180deg, 
            #5a7a5c 0%, 
            #6b8e6f 25%, 
            #7a9b7e 50%, 
            #8fad91 75%, 
            #a4b8a0 100%)`,
        boxShadow: `0px 0px 10px #004500`,
        title1: '',
        title2: '',
    };

    const randomCoupleTitles = Math.floor((Math.random() * 0.5) * 10);
    switch (randomCoupleTitles) {
        case 0:
            config.title1 = `ça charge`;
            config.title2 = `le blanc ...`
            break;
        case 1:
            config.title1 = `90% DES FEMMES`;
            config.title2 = `ont le sida...`
            break;
        case 2:
            config.title1 = `Y'a pas d'animaux`;
            config.title2 = `c'est la nature...`
            break;
        case 3:
            config.title1 = `DU POINT A`;
            config.title2 = `au point B...`
            break;
        default:
            config.title1 = `AKWABA !`
            config.title2 = `tiens un koutoukou...`
    }

    // Personnalisation selon le site
    const hostname = window.location.hostname;

    if (
        hostname.includes('boursobank.com') ||
        hostname.includes('boursorama.com') ||
        hostname.includes('abcbourse.com')
    ) {
        config.gradient = `linear-gradient(180deg, #1e3a5f 0%, #2a5a8a 50%, #3d7ea8 100%)`;

        const randomCoupleTitles = Math.floor((Math.random() * 0.4) * 10);
        switch (randomCoupleTitles) {
            case 0:
                config.title1 = `BOMBE EN ISRAEL !`;
                config.title2 = `flash info...`
                break;
            case 1:
                config.title1 = `CRASH BOURSIER !`;
                config.title2 = `regardes ton call...`
                break;
            case 2:
                config.title1 = `NOUVEAU RECORD !`;
                config.title2 = `CAC 40`
                break;
            case 3:
                config.title1 = `NOUVELLE TAXE !`;
                config.title2 = `pour le vietnam ...`
                break;
            default:
                config.title1 = `NOUVEAU RECORD !`
                config.title2 = `sur ton strike...`
        }
        config.boxShadow = `0px 0px 10px #c60663ff`;

    }

    let overlayShown = false;

    function createOverlay() {
        if (overlayShown) return;
        overlayShown = true;

        const overlay = document.createElement('div');
        overlay.id = 'pedalo-mangrove-overlay';
        overlay.innerHTML = `
            <div class="mangrove-wrapper">
                <div class="mangrove-inner-wrapper" style="background-color: ${config.backgroundColor};box-shadow: ${config.boxShadow};">
                    <div class="mangrove-bloc-pedalo">
                        <img class="mangrove-roue-avant" src="${chrome.runtime.getURL('roue-av.svg')}" alt="">
                        <img class="mangrove-pedalo" src="${chrome.runtime.getURL('pedalo.svg')}" alt="">
                        <img class="mangrove-roue-arriere" src="${chrome.runtime.getURL('roue-arr.svg')}" alt="">
                    </div>  
                    <div class="mangrove-title" style="color: ${config.titleColor};">
                        <div class="mangrove-title-1">${config.title1} </div>
                        <div class="mangrove-title-2">${config.title2}</div>
                    </div>
                </div>
            </div>
        `;
        overlay.addEventListener('click', () => {
            overlayShown = false;
            overlay.style.opacity = '0';
            setTimeout(() => {
                overlay.remove();
            }, 500);
        });
        document.documentElement.appendChild(overlay);

        // Appliquer le gradient au ::before via CSS custom property
        const innerWrapper = overlay.querySelector('.mangrove-inner-wrapper');
        if (innerWrapper) {
            innerWrapper.style.setProperty('--gradient-sea', config.gradient);
        }

        // Lancer l'animation
        startAnimation();

        // Retirer l'overlay après chargement complet
        window.addEventListener('load', () => {
            setTimeout(() => {
                overlay.style.opacity = '0';
                setTimeout(() => {
                    overlay.remove();
                    overlayShown = false;
                }, 500);
            }, 500);
        });
    }
    
    // Overlay séparé pour l'animation random du pédalo
    function createPedaloBottomOverlay() {
        const existingOverlay = document.querySelector('#pedalo-bottom-overlay');
        if (existingOverlay) return; // Ne pas créer si déjà existant
        
        const overlay = document.createElement('div');
        overlay.id = 'pedalo-bottom-overlay';
        overlay.innerHTML = `
            <div class="wrapper2">
                <div class="bloc-pedalo2">
                    <img class="roue-avant2" src="${chrome.runtime.getURL('roue-av.svg')}" alt="">
                    <img class="pedalo2" src="${chrome.runtime.getURL('pedalo.svg')}" alt="">
                    <img class="roue-arriere2" src="${chrome.runtime.getURL('roue-arr.svg')}" alt="">
                </div>
            </div>
        `;
        
        document.documentElement.appendChild(overlay);
        
        // Lancer l'animation du pédalo qui traverse
        displayPedaloBottomBar();
    }

    function startAnimation() {
        const roueArriere = document.querySelector('.mangrove-roue-arriere');
        const roueAvant = document.querySelector('.mangrove-roue-avant');
        const blocPedalo = document.querySelector('.mangrove-bloc-pedalo');
        const innerWrapper = document.querySelector('.mangrove-inner-wrapper');

        let angle = 0;

        function rotateWheels() {
            angle += 5;
            if (roueArriere) roueArriere.style.transform = `rotate(${angle}deg)`;
            if (roueAvant) roueAvant.style.transform = `rotate(${angle}deg)`;
            requestAnimationFrame(rotateWheels);
        }

        function randomRotatePedalo() {
            const randomAngle = Math.random() * -30;
            const translateYOffset = Math.sin(randomAngle * Math.PI / 180) * 20;

            if (blocPedalo) {
                blocPedalo.style.transform = `translate(-50%, calc(-50% + ${translateYOffset}px)) rotate(${randomAngle}deg)`;
            }
        }
        setInterval(randomRotatePedalo, 1000);
        rotateWheels();
    }

    // Afficher l'overlay au début du chargement
    if (document.readyState === 'loading') {
        createOverlay();
    } else {
        createOverlay();
    }


    function displayPedaloBottomBar() {
        const roueArriere2 = document.querySelector('.roue-arriere2');
        const roueAvant2 = document.querySelector('.roue-avant2');
        const blocPedalo2 = document.querySelector('.bloc-pedalo2');

        // Vérifier que les éléments existent
        if (!roueArriere2 || !roueAvant2 || !blocPedalo2) {
            console.error('Elements not found for bottom bar animation');
            return;
        }

        let angle = 0;
        const windowWidth = window.innerWidth;
        console.log('Window width:', windowWidth);

        let position = -100;
        let animationRunning = true;
        const duration = 5000;
        const startTime = Date.now();

        function movePedalo() {
            if (!animationRunning) return;

            const elapsed = Date.now() - startTime;
            const progress = Math.min(elapsed / duration, 1);
            position = -100 + (windowWidth + 200) * progress;
            blocPedalo2.style.left = `${position}px`;

            if (progress >= 1) {
                animationRunning = false;
                // Retirer l'overlay après l'animation
                setTimeout(() => {
                    const overlay = document.querySelector('#pedalo-bottom-overlay');
                    if (overlay) overlay.remove();
                }, 1000);
            } else {
                requestAnimationFrame(movePedalo);
            }
        }
        movePedalo();

        function animation() {
            if (!animationRunning) return;
            angle += 5;
            if (roueArriere2) roueArriere2.style.transform = `rotate(${angle}deg)`;
            if (roueAvant2) roueAvant2.style.transform = `rotate(${angle}deg)`;
            requestAnimationFrame(animation);
        }
        animation();
    }

    function randomStartPedalo() {
        const randomNumber = Math.floor((Math.random() * 0.2) * 10);
        if (randomNumber === 0) {
            createPedaloBottomOverlay();
        }
    }
    
    // Lancer la fonction random toutes les 10 secondes après le chargement de la page
    window.addEventListener('load', () => {
        setInterval(randomStartPedalo, 1000 * 60);
    });

})();
