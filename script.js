document.addEventListener('DOMContentLoaded', () => {
    const menuToggle = document.querySelector('.menu-toggle');
    const navLinks = document.querySelector('.nav-links');

    if (menuToggle && navLinks) {
        menuToggle.addEventListener('click', () => {
            // Toggle the open class for mobile visibility
            navLinks.classList.toggle('active');
            
            // Subtle animation for the hamburger icon lines
            menuToggle.classList.toggle('toggle-open');
        });

        // Close mobile menu if a user clicks outside the navigation container
        document.addEventListener('click', (event) => {
            const isClickInsideNav = menuToggle.contains(event.target) || navLinks.contains(event.target);
            if (!isClickInsideNav && navLinks.classList.contains('active')) {
                navLinks.classList.remove('active');
            }
        });
    }
});