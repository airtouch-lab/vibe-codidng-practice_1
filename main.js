// Smooth scrolling and interactive effects
document.addEventListener('DOMContentLoaded', function() {
    // Add click handlers to grid items
    const gridItems = document.querySelectorAll('.grid-item');
    
    gridItems.forEach(item => {
        item.addEventListener('click', function() {
            const text = this.querySelector('.grid-text').textContent;
            console.log(`Clicked on: ${text}`);
            
            // Add a temporary animation effect
            this.style.transform = 'scale(0.95)';
            setTimeout(() => {
                this.style.transform = '';
            }, 150);
        });
        
        // Add keyboard navigation support
        item.addEventListener('keydown', function(e) {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                this.click();
            }
        });
        
        // Make items focusable for accessibility
        item.setAttribute('tabindex', '0');
        item.setAttribute('role', 'button');
        item.setAttribute('aria-label', `Click to learn more about ${item.querySelector('.grid-text').textContent}`);
    });
    
    // Add smooth hover effects
    gridItems.forEach(item => {
        item.addEventListener('mouseenter', function() {
            this.style.transition = 'all 0.3s ease';
        });
    });
    
    // Add scroll animation for header
    const header = document.querySelector('.header');
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);
    
    // Set initial state for animation
    header.style.opacity = '0';
    header.style.transform = 'translateY(30px)';
    header.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
    
    observer.observe(header);
    
    // Add animation to grid items
    const gridContainer = document.querySelector('.grid-container');
    const gridObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                const items = entry.target.querySelectorAll('.grid-item');
                items.forEach((item, itemIndex) => {
                    setTimeout(() => {
                        item.style.opacity = '1';
                        item.style.transform = 'translateY(0)';
                    }, itemIndex * 100);
                });
            }
        });
    }, observerOptions);
    
    // Set initial state for grid items
    const gridItemsArray = document.querySelectorAll('.grid-item');
    gridItemsArray.forEach(item => {
        item.style.opacity = '0';
        item.style.transform = 'translateY(30px)';
        item.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    });
    
    gridObserver.observe(gridContainer);
    
    // Add learn more link functionality
    const learnMoreLink = document.querySelector('.learn-more-link');
    if (learnMoreLink) {
        learnMoreLink.addEventListener('click', function(e) {
            e.preventDefault();
            alert('This would typically navigate to more information about Readymag features.');
        });
    }
    
    // Add touch support for mobile
    gridItems.forEach(item => {
        item.addEventListener('touchstart', function() {
            this.style.transform = 'scale(0.98)';
        });
        
        item.addEventListener('touchend', function() {
            this.style.transform = '';
        });
    });
});
