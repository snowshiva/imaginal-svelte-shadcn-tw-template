// Wait for the DOM to be fully loaded
document.addEventListener('DOMContentLoaded', function() {
    // Get the dynamic content element
    const dynamicContent = document.getElementById('dynamic-content');
    
    // Add a welcome message with the current date
    const now = new Date();
    const formattedDate = now.toLocaleDateString('en-US', {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    });
    
    dynamicContent.innerHTML = `
        <p class="mb-4">Welcome to our site!</p>
        <p class="text-sm">Today is ${formattedDate}</p>
    `;
    
    // Add a simple animation to the logo on click
    const logo = document.querySelector('img');
    logo.addEventListener('click', function() {
        this.classList.add('rotate-12');
        
        // Remove the class after the animation completes
        setTimeout(() => {
            this.classList.remove('rotate-12');
        }, 1000);
    });
});
