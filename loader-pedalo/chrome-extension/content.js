// Créer et injecter l'overlay au chargement de chaque page
(function() {
    'use strict';
    
    // Ne pas afficher sur les pages d'extension Chrome
    if (window.location.protocol === 'chrome-extension:') return;
    
    let overlayShown = false;
    
    function createOverlay() {
        if (overlayShown) return;
        overlayShown = true;
        
        const overlay = document.createElement('div');
        overlay.id = 'pedalo-loading-overlay';
        overlay.innerHTML = `
            <div class="pedalo-container-loader">
                <div class="pedalo-bloc-title">
                    <div class="pedalo-title">Akwaba</div>
                    <div class="pedalo-pending">...</div>
                </div>
                <div class="pedalo-loader">
                    <div class="pedalo-bloc-pedalo">
                        <img class="pedalo-roue-avant" src="${chrome.runtime.getURL('roue-av.svg')}" alt="">
                        <img class="pedalo-pedalo" src="${chrome.runtime.getURL('pedalo-2.png')}" alt="">
                        <img class="pedalo-roue-arriere" src="${chrome.runtime.getURL('roue-arr.svg')}" alt="">
                    </div>    
                    <div class="pedalo-progress-background"></div>          
                    <div class="pedalo-progress"></div>
                    <div class="pedalo-number">0%</div>
                    <img class="pedalo-arbre" src="${chrome.runtime.getURL('arbre.svg')}" alt="">
                </div>
            </div>
        `;
        
        document.documentElement.appendChild(overlay);
        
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
    
    function startAnimation() {
        const progress = document.querySelector('.pedalo-progress');
        const number = document.querySelector('.pedalo-number');
        const pending = document.querySelector('.pedalo-pending');
        const blocPedalo = document.querySelector('.pedalo-bloc-pedalo');
        const roueAvant = document.querySelector('.pedalo-roue-avant');
        const roueArriere = document.querySelector('.pedalo-roue-arriere');
        
        let width = 0;
        
        const updateProgress = () => {
            if (width >= 100) {
                return;
            }
            
            const increment = Math.random() * 0.6 + 0.2;
            width = Math.min(width + increment, 100);
            
            if (progress) progress.style.width = width + '%';
            if (number) number.textContent = Math.floor(width) + '%';
            
            if (width <= 90 && width >= 10) {
                if (width - 20 < 0) {
                    if (blocPedalo) blocPedalo.style.left = '0%';
                } else {
                    if (blocPedalo) blocPedalo.style.left = (width - 20) + '%';
                    if (roueAvant) roueAvant.style.transform = `rotate(${width * 30.6}deg)`;
                    if (roueArriere) roueArriere.style.transform = `rotate(${width * 10.6}deg)`;
                }
                if (width >= 50 && width <= 70) {
                    if (blocPedalo) blocPedalo.style.transform = 'rotate(-30deg) translateY(30px)';
                } else if (width > 70) {
                    if (blocPedalo) blocPedalo.style.transform = 'rotate(0deg) translateY(0px)';
                }
            }
            
            setTimeout(updateProgress, 20);
        };
        
        const increasePending = () => {
            if (pending) {
                const textContent = '.'.repeat((pending.textContent.length % 3) + 1);
                pending.textContent = textContent;
                setTimeout(increasePending, 1000);
            }
        };
        
        updateProgress();
        increasePending();
    }
    
    // Afficher l'overlay au début du chargement
    if (document.readyState === 'loading') {
        createOverlay();
    } else {
        // Si la page est déjà chargée (navigation rapide)
        createOverlay();
    }
    
})();
