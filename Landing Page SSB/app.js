/**
 * SKILLSANDBOX Landing Page Script
 * ---------------------------------
 * This script handles the automatic, seamless-looping carousel
 * in the "Features & Screenshot" section.
 *
 * It waits for the HTML to be fully loaded, then finds the
 * carousel, clones the first slide for a seamless loop,
 * and starts an interval to advance the slides.
 */

// Wait for the DOM to be fully loaded before running the script
document.addEventListener('DOMContentLoaded', () => {

    // --- Configuration ---
    const SLIDE_INTERVAL = 2500; // Auto-slide every 2.5 seconds (2500ms)
    const TRANSITION_DURATION = 500; // Animation speed (0.5 seconds)

    // --- Element Selection ---
    const track = document.getElementById('carousel-track');
    
    // Check if the carousel track actually exists on this page
    if (track) {
        
        // Get all slides. Note: this is a "live" NodeList.
        const slides = track.querySelectorAll('.w-full.flex-shrink-0');
        
        // Check if there is more than one slide to make a carousel
        if (slides.length > 1) {
            
            // --- Setup for Seamless Loop ---
            
            // 1. Clone the first slide
            const firstSlideClone = slides[0].cloneNode(true);
            
            // 2. Append the clone to the end of the track
            track.appendChild(firstSlideClone);

            // --- State Variables ---
            let currentSlide = 0;
            // Get the *new* total number of slides (including the clone)
            const slideCount = slides.length; // This is the original count

            // --- Interval Function ---
            setInterval(() => {
                
                // 1. Increment the slide index
                currentSlide++;

                // 2. Apply the transition and transform
                // We use CSS transform for smooth, hardware-accelerated animation
                track.style.transition = `transform ${TRANSITION_DURATION}ms ease-in-out`;
                track.style.transform = `translateX(-${currentSlide * 100}%)`;

                // 3. Check for reset
                // If we are now on the *cloned* slide (at index 'slideCount')
                if (currentSlide === slideCount) {
                    
                    // After the animation finishes (TRANSITION_DURATION),
                    // reset to the *real* first slide (index 0)
                    // We use setTimeout to wait for the animation to end
                    setTimeout(() => {
                        
                        // Disable the transition for an instant "jump"
                        track.style.transition = 'none';
                        
                        // Jump back to the beginning
                        track.style.transform = 'translateX(0%)';
                        
                        // Reset the index
                        currentSlide = 0;

                    }, TRANSITION_DURATION);
                }

            }, SLIDE_INTERVAL);
        }
    }
});