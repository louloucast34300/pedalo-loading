window.addEventListener('DOMContentLoaded', () => {
    const roueArriere = document.querySelector('.roue-arriere');
    const roueAvant = document.querySelector('.roue-avant');
    const blocPedalo = document.querySelector('.bloc-pedalo');

    let angle = 0;

    function rotateWheels() {
        angle += 5; // Adjust the rotation speed as needed
        roueArriere.style.transform = `rotate(${angle}deg)`;
        roueAvant.style.transform = `rotate(${angle}deg)`;
        requestAnimationFrame(rotateWheels);
    }

    function randomRotatePedalo() {
        // Random angle between 0 and -30 degrees
        const randomAngle = Math.random() * -30;
        
        // Calculer le translateY en fonction de l'angle pour compenser le déplacement
        // La formule utilise le sinus pour ajuster la position verticale
        const translateYOffset = Math.sin(randomAngle * Math.PI / 180) * 20;
        
        blocPedalo.style.transform = `translate(-50%, calc(-50% + ${translateYOffset}px)) rotate(${randomAngle}deg)`;
    }

    setInterval(randomRotatePedalo, 1000); // Rotate the pedalo every second

    rotateWheels();


    function displayPedaloBottomBar() {
        const roueArriere2 = document.querySelector('.roue-arriere2');
        const roueAvant2 = document.querySelector('.roue-avant2');
        const blocPedalo2 = document.querySelector('.bloc-pedalo2');  
        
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
                setTimeout(() => {
                    position = -100;
                    blocPedalo2.style.left = `${position}px`;
                }, 1000);
            } else {
                requestAnimationFrame(movePedalo);
            }
        }
        movePedalo();


        
        function animation() {
            angle += 5; // Adjust the rotation speed as needed
            roueArriere2.style.transform = `rotate(${angle}deg)`;
            roueAvant2.style.transform = `rotate(${angle}deg)`;
            requestAnimationFrame(animation);
        }
        animation();
    }
    displayPedaloBottomBar();
})