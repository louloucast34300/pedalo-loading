window.addEventListener('DOMContentLoaded', () => {
    const progress = document.querySelector('.progress');
    const number = document.querySelector('.number');
    const pending = document.querySelector('.pending');

    const blocPedalo = document.querySelector('.bloc-pedalo');
    const roueAvant = document.querySelector('.roue-avant');
    const roueArriere = document.querySelector('.roue-arriere');
    let width = 0;
    
    const updateProgress = () => {
        if (width >= 100) {
            return;
        }
        
        const increment = Math.random() * 0.1 + 0.2;
        width = Math.min(width + increment, 100);
        
        progress.style.width = width + '%';
        number.textContent = Math.floor(width) + '%';
        
        if (width <= 90 && width >= 10) {
            if (width - 20 < 0) {
                blocPedalo.style.left = '0%';
            } else {
                blocPedalo.style.left = (width - 20) + '%';
                roueAvant.style.transform = `rotate(${width * 30.6}deg)`;
                roueArriere.style.transform = `rotate(${width *10.6}deg)`;
            }
            if(width >=50 && width <= 70){
                blocPedalo.style.transform = 'rotate(-30deg) translateY(30px)';
            }else if(width > 70){
                blocPedalo.style.transform = 'rotate(0deg) translateY(0px)';
            }
        }
        
        setTimeout(updateProgress, 20);
    };
    
    updateProgress();
});

const increasePending = () => {
    const pending = document.querySelector('.pending');
    const textContent = '.'.repeat((pending.textContent.length % 3) + 1);
    pending.textContent = textContent;
    setTimeout(increasePending, 1000);
}

increasePending();