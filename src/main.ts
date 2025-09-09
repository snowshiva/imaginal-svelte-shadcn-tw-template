// Wait for the DOM to be fully loaded
document.addEventListener('DOMContentLoaded', function() {
    
    // Add a simple animation to the logo on click
    const logo: SVGElement | null = document.querySelector('#logo-image');
    if (logo) {
        logo.addEventListener('click', function(this: SVGElement) {
            this.classList.add('rotate-12');
            
            // Remove the class after the animation completes
            setTimeout(() => {
                this.classList.remove('rotate-12');
            }, 1000);
        });
    }
});
