// Get the elements we need to interact with
const menuToggle = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('.nav-links');
const aboutSection = document.getElementById('about');

// Add click event listener to the menu toggle button
menuToggle.addEventListener('click', function () {
    // Toggle the 'active' class on the nav links
    navLinks.classList.toggle('active');
});

// Optional: Close the menu when a link is clicked (good UX)
navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', function (e) {
        // Prevent default behavior if needed (for smooth scrolling)
        e.preventDefault();

        // Remove the 'active' class to close the menu
        navLinks.classList.remove('active');

        // If the clicked link is for the About section, show it
        if (link.getAttribute('href') === '#about') {
            aboutSection.classList.add('show');
            // Scroll to the about section smoothly
            aboutSection.scrollIntoView({ behavior: 'smooth' });
        }
    });
});
