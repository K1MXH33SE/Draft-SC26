// Accordion Toggle
function toggleContent(elementId, headerElement) {
    var content = document.getElementById(elementId);
    var icon = headerElement.querySelector('.accordion-icon');

    if (content.style.maxHeight) {
        content.style.maxHeight = null;
        icon.innerHTML = "+";
    } else {
        content.style.maxHeight = content.scrollHeight + "px";
        icon.innerHTML = "&mdash;";
    }
}

// Horizontal Scroll Logic
const scrollContainer = document.querySelector('.scroll-container');
const stickyWrapper = document.querySelector('.sticky-wrapper');
const horizontalTrack = document.querySelector('.horizontal-track');

window.addEventListener('scroll', () => {
    // 1. Get position relative to viewport
    const containerTop = scrollContainer.getBoundingClientRect().top;
    
    // 2. Dimensions
    const containerHeight = scrollContainer.offsetHeight;
    const viewportHeight = window.innerHeight;
    
    // 3. Logic for percentage scrolled
    let percentage = 0;
    
    if (containerTop <= 0 && containerTop > -(containerHeight - viewportHeight)) {
        const scrolledDistance = Math.abs(containerTop);
        const maxDistance = containerHeight - viewportHeight;
        percentage = scrolledDistance / maxDistance;
    } else if (containerTop <= -(containerHeight - viewportHeight)) {
        percentage = 1;
    }
    
    // 4. Move Track (200vw for 2 extra slides)
    const moveAmount = percentage * 200; 
    horizontalTrack.style.transform = `translateX(-${moveAmount}vw)`;
});