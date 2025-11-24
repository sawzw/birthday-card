// Create floating balloons
function createBalloons() {
    const colors = ['#ff6b6b', '#ff8e8e', '#ffb6c1', '#ffd3b6', '#d4a5a5', '#a8e6cf'];
    const emojis = ['🎈', '🎉', '🎊', '🎁', '🎀', '💝'];
    const balloonsContainer = document.querySelector('.balloons');
    
    // Clear existing balloons
    balloonsContainer.innerHTML = '';
    
    // Create 25 balloons (more for better coverage)
    for (let i = 0; i < 25; i++) {
        const balloon = document.createElement('div');
        balloon.className = 'balloon';
        
        // Random position
        const left = Math.random() * 100;
        const animationDuration = 8 + Math.random() * 8; // 8-16 seconds
        const delay = Math.random() * 5; // 0-5 seconds
        const size = 40 + Math.random() * 40; // 40-80px
        const color = colors[Math.floor(Math.random() * colors.length)];
        const emoji = emojis[Math.floor(Math.random() * emojis.length)];
        const rotation = Math.random() * 30 - 15; // -15 to 15 degrees
        
        // Set styles
        balloon.style.left = `${left}%`;
        balloon.style.bottom = `${-100 - Math.random() * 100}px`; // Start at different heights
        balloon.style.width = `${size}px`;
        balloon.style.height = `${size * 1.3}px`;
        balloon.style.background = color;
        balloon.style.animation = `float ${animationDuration}s ease-in-out ${delay}s infinite`;
        balloon.textContent = emoji;
        balloon.style.display = 'flex';
        balloon.style.justifyContent = 'center';
        balloon.style.alignItems = 'center';
        balloon.style.fontSize = `${size * 0.6}px`;
        balloon.style.transform = `rotate(${rotation}deg)`;
        
        // Add balloon string
        const string = document.createElement('div');
        string.style.position = 'absolute';
        string.style.width = '2px';
        string.style.height = `${size * 0.8}px`;
        string.style.background = 'rgba(0, 0, 0, 0.2)';
        string.style.bottom = `-${size * 0.8}px`;
        string.style.left = '50%';
        string.style.transform = 'translateX(-50%)';
        
        balloon.appendChild(string);
        balloonsContainer.appendChild(balloon);
    }
}

// Confetti effect
function createConfetti() {
    const colors = ['#ff6b6b', '#ff8e8e', '#ffb6c1', '#ffd3b6', '#a8e6cf', '#dcedc1', '#ffecb3', '#ffcc80', '#c5e1a5', '#b2ebf2'];
    const container = document.querySelector('.confetti-container');
    
    // Clear existing confetti
    container.innerHTML = '';
    
    // Create 150 pieces of confetti
    for (let i = 0; i < 150; i++) {
        const confetti = document.createElement('div');
        confetti.className = 'confetti';
        
        // Random properties
        const size = Math.random() * 10 + 5; // 5-15px
        const color = colors[Math.floor(Math.random() * colors.length)];
        const left = Math.random() * 100; // 0-100% of viewport width
        const animationDuration = Math.random() * 3 + 2; // 2-5 seconds
        const delay = Math.random() * 5; // 0-5 seconds
        const rotation = Math.random() * 360; // 0-360 degrees
        const shape = Math.random() > 0.5 ? '50%' : '0';
        
        // Set styles
        confetti.style.width = `${size}px`;
        confetti.style.height = `${size}px`;
        confetti.style.background = color;
        confetti.style.left = `${left}%`;
        confetti.style.top = '-20px';
        confetti.style.opacity = '0.8';
        confetti.style.borderRadius = shape;
        confetti.style.position = 'absolute';
        confetti.style.transform = `rotate(${rotation}deg)`;
        
        // Create animation
        const animation = confetti.animate([
            { 
                transform: `translateY(0) rotate(${rotation}deg)`, 
                opacity: 0.8,
                left: `${left}%`
            },
            { 
                transform: `translateY(${window.innerHeight + 20}px) rotate(${rotation + 360}deg)`,
                opacity: 0,
                left: `${left + (Math.random() * 40 - 20)}%` // Slight horizontal movement
            }
        ], {
            duration: animationDuration * 1000,
            delay: delay * 1000,
            easing: 'cubic-bezier(0.1, 0.8, 0.3, 1)', // Smooth fall
            fill: 'forwards'
        });
        
        container.appendChild(confetti);
        
        // Remove confetti element after animation completes
        animation.onfinish = () => {
            confetti.remove();
        };
    }
}

// Play birthday song
function playBirthdaySong() {
    // This function is handled by the HTML5 audio element
    console.log('Birthday song is played through HTML5 audio element');
}

// Initialize everything when the page loads
document.addEventListener('DOMContentLoaded', function() {
    // Create initial balloons and confetti
    createBalloons();
    
    // Play music when the page loads
    const audio = document.getElementById('birthdaySong');
    const musicBtn = document.getElementById('musicToggle');
    let isPlaying = false;

    // Music toggle button
    musicBtn.addEventListener('click', function() {
        if (isPlaying) {
            audio.pause();
            musicBtn.innerHTML = '<i class="fas fa-music"></i><span>Play Music</span>';
        } else {
            audio.play().catch(e => console.log('Audio play failed:', e));
            musicBtn.innerHTML = '<i class="fas fa-pause"></i><span>Pause Music</span>';
        }
        isPlaying = !isPlaying;
    });
    
    // Envelope open/close
    const envelope = document.querySelector('.envelope-wrapper');
    if (envelope) {
        console.log('Envelope element found, adding click listener...');
        
        envelope.addEventListener('click', function(e) {
            e.stopPropagation(); // Prevent event bubbling
            console.log('Envelope clicked!');
            
            this.classList.toggle('open');
            console.log('Toggled open class, current state:', this.classList.contains('open'));
            
            // Add a subtle confetti effect when opening the envelope
            if (this.classList.contains('open')) {
                console.log('Creating confetti...');
                createConfetti();
            }
        });
    }
    
    // Blow out candle
    const candle = document.querySelector('.candle');
    const blowBtn = document.getElementById('blowCandle');
    
    if (blowBtn && candle) {
        // Add blowing effect on button hover
        blowBtn.addEventListener('mouseover', function() {
            if (!candle.classList.contains('out')) {
                const flame = document.querySelector('.flame');
                flame.style.transform = 'scale(0.8) translateY(5px)';
                flame.style.transition = 'transform 0.2s ease';
            }
        });
        
        blowBtn.addEventListener('mouseout', function() {
            if (!candle.classList.contains('out')) {
                const flame = document.querySelector('.flame');
                flame.style.transform = 'scale(1) translateY(0)';
            }
        });
        
        blowBtn.addEventListener('click', function() {
            if (!candle.classList.contains('out')) {
                // Add 'out' class to candle
                candle.classList.add('out');
                
                // Change button text
                this.innerHTML = 'Make a wish! <i class="fas fa-birthday-cake"></i>';
                this.classList.add('wish-granted');
                
                // Create confetti effect when candle is blown out
                createConfetti();
                
                // Play a subtle 'whoosh' sound for blowing out the candle
                const blowSound = new Audio('https://assets.mixkit.co/sfx/preview/mixkit-whoosh-2116.mp3');
                blowSound.volume = 0.3;
                blowSound.play().catch(e => console.log('Sound play failed:', e));
                
                // Change button after a delay
                setTimeout(() => {
                    this.innerHTML = 'Wish made! <i class="fas fa-heart"></i>';
                    this.disabled = true;
                    
                    // Show a special message after the wish is made
                    const wishMessage = document.createElement('div');
                    wishMessage.className = 'wish-message';
                    wishMessage.innerHTML = 'Your wish will come true! <i class="fas fa-magic"></i>';
                    wishMessage.style.position = 'fixed';
                    wishMessage.style.bottom = '20px';
                    wishMessage.style.left = '50%';
                    wishMessage.style.transform = 'translateX(-50%)';
                    wishMessage.style.background = 'rgba(255, 255, 255, 0.9)';
                    wishMessage.style.padding = '10px 20px';
                    wishMessage.style.borderRadius = '20px';
                    wishMessage.style.boxShadow = '0 4px 15px rgba(0, 0, 0, 0.1)';
                    wishMessage.style.zIndex = '1000';
                    wishMessage.style.animation = 'fadeIn 0.5s ease-out';
                    document.body.appendChild(wishMessage);
                    
                    // Remove the message after 3 seconds
                    setTimeout(() => {
                        wishMessage.style.animation = 'fadeOut 0.5s ease-out';
                        setTimeout(() => {
                            wishMessage.remove();
                        }, 500);
                    }, 3000);
                }, 1500);
            }
        });
    }
    
    // Countdown timer
    function updateCountdown() {
        // Set the target date (November 25, 2025)
        const now = new Date();
        const birthday = new Date('2026-02-10T00:00:00');
        
        const diff = birthday - now;
        
        if (diff <= 0) {
            // Birthday has arrived!
            document.getElementById('days').textContent = '00';
            document.getElementById('hours').textContent = '00';
            document.getElementById('minutes').textContent = '00';
            document.getElementById('seconds').textContent = '00';
            
            // Show birthday message
            const countdownText = document.querySelector('.countdown-text');
            if (countdownText) {
                countdownText.textContent = 'Happy Birthday! The special day is here! 🎉';
                countdownText.style.color = '#ff4081';
                countdownText.style.fontWeight = 'bold';
                
                // Create a more dramatic confetti effect
                setInterval(createConfetti, 2000);
            }
            
            return;
        }
        
        const days = Math.floor(diff / (1000 * 60 * 60 * 24));
        const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((diff % (1000 * 60)) / 1000);
        
        // Add animation class when numbers change
        const animateNumber = (element, newValue) => {
            if (element.textContent !== newValue) {
                element.classList.add('changing');
                setTimeout(() => {
                    element.textContent = newValue;
                    element.classList.remove('changing');
                }, 150);
            } else {
                element.textContent = newValue;
            }
        };
        
        animateNumber(document.getElementById('days'), String(days).padStart(2, '0'));
        animateNumber(document.getElementById('hours'), String(hours).padStart(2, '0'));
        animateNumber(document.getElementById('minutes'), String(minutes).padStart(2, '0'));
        animateNumber(document.getElementById('seconds'), String(seconds).padStart(2, '0'));
    }
    
    // Update countdown every second
    setInterval(updateCountdown, 1000);
    updateCountdown(); // Initial call
    
    // Initialize memory slider
    let currentSlide = 0;
    let slideInterval;
    const slides = document.querySelectorAll('.memory-slide');
    const totalSlides = slides.length;
    
    function showSlide(index) {
        // Wrap around if at the end or beginning
        if (index >= totalSlides) {
            currentSlide = 0;
        } else if (index < 0) {
            currentSlide = totalSlides - 1;
        } else {
            currentSlide = index;
        }
        
        // Update active class
        slides.forEach((slide, i) => {
            slide.classList.toggle('active', i === currentSlide);
        });
        
        // Calculate offset for smooth sliding
        const offset = -currentSlide * 100;
        document.querySelector('.memory-slider').style.transform = `translateX(${offset}%)`;
    }
    
    // Auto-advance slides
    function startSlideShow() {
        clearInterval(slideInterval);
        slideInterval = setInterval(() => {
            showSlide(currentSlide + 1);
        }, 5000);
    }
    
    // Start the slideshow
    startSlideShow();
    
    // Pause slideshow on hover
    const sliderContainer = document.querySelector('.memories');
    if (sliderContainer) {
        sliderContainer.addEventListener('mouseenter', () => {
            clearInterval(slideInterval);
        });
        
        sliderContainer.addEventListener('mouseleave', () => {
            startSlideShow();
        });
    }
    
    // Add touch events for mobile swipe
    let touchStartX = 0;
    let touchEndX = 0;
    
    const slider = document.querySelector('.memory-slider');
    if (slider) {
        slider.addEventListener('touchstart', e => {
            touchStartX = e.changedTouches[0].screenX;
            clearInterval(slideInterval); // Pause autoplay during swipe
        }, { passive: true });
        
        slider.addEventListener('touchend', e => {
            touchEndX = e.changedTouches[0].screenX;
            handleSwipe();
            startSlideShow(); // Resume autoplay after swipe
        }, { passive: true });
    }
    
    function handleSwipe() {
        // Minimum swipe distance (in pixels) to trigger slide change
        const minSwipeDistance = 50;
        
        if (touchEndX < touchStartX - minSwipeDistance) {
            // Swipe left - next slide
            showSlide(currentSlide + 1);
        } else if (touchEndX > touchStartX + minSwipeDistance) {
            // Swipe right - previous slide
            showSlide(currentSlide - 1);
        }
    }
    
    // Add keyboard navigation
    document.addEventListener('keydown', e => {
        if (e.key === 'ArrowLeft') {
            showSlide(currentSlide - 1);
        } else if (e.key === 'ArrowRight') {
            showSlide(currentSlide + 1);
        }
    });
    
    // Initialize the first slide
    showSlide(0);
    
    // Add hover effect to gallery items
    const galleryItems = document.querySelectorAll('.gallery-item');
    galleryItems.forEach(item => {
        item.addEventListener('mouseenter', () => {
            item.style.transform = 'translateY(-10px)';
            item.style.boxShadow = '0 15px 30px rgba(0, 0, 0, 0.2)';
        });
        
        item.addEventListener('mouseleave', () => {
            item.style.transform = 'translateY(0)';
            item.style.boxShadow = '0 4px 15px rgba(0, 0, 0, 0.1)';
        });
        
        // Add click effect to gallery items
        item.addEventListener('click', () => {
            // Create a modal to show the image in larger size
            const modal = document.createElement('div');
            modal.className = 'gallery-modal';
            modal.style.position = 'fixed';
            modal.style.top = '0';
            modal.style.left = '0';
            modal.style.width = '100%';
            modal.style.height = '100%';
            modal.style.backgroundColor = 'rgba(0, 0, 0, 0.9)';
            modal.style.display = 'flex';
            modal.style.justifyContent = 'center';
            modal.style.alignItems = 'center';
            modal.style.zIndex = '2000';
            modal.style.opacity = '0';
            modal.style.transition = 'opacity 0.3s ease';
            
            // Add the image to the modal
            const img = document.createElement('img');
            img.src = item.style.backgroundImage.replace('url("', '').replace('")', '');
            img.style.maxWidth = '90%';
            img.style.maxHeight = '90%';
            img.style.borderRadius = '10px';
            img.style.boxShadow = '0 10px 30px rgba(0, 0, 0, 0.3)';
            img.style.transform = 'scale(0.9)';
            img.style.transition = 'transform 0.3s ease';
            
            // Add caption if available
            const caption = document.createElement('div');
            caption.className = 'gallery-caption';
            caption.textContent = item.querySelector('.gallery-overlay span')?.textContent || 'Memory';
            caption.style.position = 'absolute';
            caption.style.bottom = '20px';
            caption.style.color = '#fff';
            caption.style.padding = '10px 20px';
            caption.style.background = 'rgba(0, 0, 0, 0.7)';
            caption.style.borderRadius = '20px';
            caption.style.opacity = '0';
            caption.style.transform = 'translateY(20px)';
            caption.style.transition = 'all 0.3s ease';
            
            // Close button
            const closeBtn = document.createElement('button');
            closeBtn.innerHTML = '&times;';
            closeBtn.style.position = 'absolute';
            closeBtn.style.top = '20px';
            closeBtn.style.right = '30px';
            closeBtn.style.background = 'none';
            closeBtn.style.border = 'none';
            closeBtn.style.color = '#fff';
            closeBtn.style.fontSize = '36px';
            closeBtn.style.cursor = 'pointer';
            closeBtn.style.padding = '0 15px';
            closeBtn.style.borderRadius = '50%';
            closeBtn.style.transition = 'all 0.3s ease';
            
            closeBtn.addEventListener('mouseover', () => {
                closeBtn.style.background = 'rgba(255, 255, 255, 0.2)';
                closeBtn.style.transform = 'rotate(90deg)';
            });
            
            closeBtn.addEventListener('mouseout', () => {
                closeBtn.style.background = 'none';
                closeBtn.style.transform = 'rotate(0deg)';
            });
            
            // Close modal function
            const closeModal = () => {
                modal.style.opacity = '0';
                img.style.transform = 'scale(0.9)';
                caption.style.opacity = '0';
                caption.style.transform = 'translateY(20px)';
                
                setTimeout(() => {
                    document.body.removeChild(modal);
                    document.body.style.overflow = 'auto';
                }, 300);
            };
            
            closeBtn.addEventListener('click', closeModal);
            
            // Close when clicking outside the image
            modal.addEventListener('click', (e) => {
                if (e.target === modal) {
                    closeModal();
                }
            });
            
            // Add elements to modal
            modal.appendChild(img);
            modal.appendChild(caption);
            modal.appendChild(closeBtn);
            
            // Add modal to body
            document.body.appendChild(modal);
            document.body.style.overflow = 'hidden';
            
            // Trigger reflow to enable animation
            setTimeout(() => {
                modal.style.opacity = '1';
                img.style.transform = 'scale(1)';
                setTimeout(() => {
                    caption.style.opacity = '1';
                    caption.style.transform = 'translateY(0)';
                }, 200);
            }, 10);
            
            // Add keyboard navigation for modal
            const handleKeyDown = (e) => {
                if (e.key === 'Escape') {
                    closeModal();
                    document.removeEventListener('keydown', handleKeyDown);
                } else if (e.key === 'ArrowLeft') {
                    // Previous image
                    const currentIndex = Array.from(galleryItems).indexOf(item);
                    const prevIndex = (currentIndex - 1 + galleryItems.length) % galleryItems.length;
                    galleryItems[prevIndex].click();
                } else if (e.key === 'ArrowRight') {
                    // Next image
                    const currentIndex = Array.from(galleryItems).indexOf(item);
                    const nextIndex = (currentIndex + 1) % galleryItems.length;
                    galleryItems[nextIndex].click();
                }
            };
            
            document.addEventListener('keydown', handleKeyDown);
        });
    });
    
    // Add animation to wish items on scroll
    const wishItems = document.querySelectorAll('.wish-item');
    
    const animateOnScroll = () => {
        wishItems.forEach((item, index) => {
            const itemTop = item.getBoundingClientRect().top;
            const windowHeight = window.innerHeight;
            
            if (itemTop < windowHeight - 50) {
                // Add staggered animation
                item.style.animation = `fadeInUp 0.6s ease-out ${index * 0.1}s forwards`;
                item.style.opacity = '0';
            }
        });
    };
    
    // Initial check
    animateOnScroll();
    
    // Check on scroll
    window.addEventListener('scroll', animateOnScroll);
    
    // Add a subtle parallax effect to the header
    const header = document.querySelector('.header');
    if (header) {
        window.addEventListener('mousemove', (e) => {
            const x = (window.innerWidth / 2 - e.pageX) / 50;
            const y = (window.innerHeight / 2 - e.pageY) / 50;
            header.style.transform = `translate(${x}px, ${y}px)`;
        });
    }
    
    // Add typing effect to the title
    const title = document.querySelector('.title');
    if (title) {
        const text = title.textContent;
        title.textContent = '';
        
        let i = 0;
        const typeWriter = () => {
            if (i < text.length) {
                title.textContent += text.charAt(i);
                i++;
                setTimeout(typeWriter, 100);
            }
        };
        
        // Start typing after a short delay
        setTimeout(typeWriter, 1000);
    }
});

// Add responsive behavior
window.addEventListener('resize', function() {
    // Recreate balloons on resize for better responsiveness
    createBalloons();
});