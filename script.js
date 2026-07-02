document.addEventListener('DOMContentLoaded', () => {
    
    /* =========================================
       Dynamic URL Personalization
       ========================================= */
    const urlParams = new URLSearchParams(window.location.search);
    const clientName = urlParams.get('client');
    const displayElement = document.getElementById('client-name-display');
    const acceptBtn = document.getElementById('btn-accept-proposal');

    if (clientName) {
        // Decode and format the client name
        const formattedName = decodeURIComponent(clientName).replace(/-/g, ' ');
        if (displayElement) {
            displayElement.textContent = `pour ${formattedName}`;
        }
        
        // Update the WhatsApp accept button with the client name
        if (acceptBtn) {
            const message = encodeURIComponent(`Bonjour J.A & Alpha. Je suis ${formattedName}, j'ai lu votre proposition d'accompagnement et je souhaite l'accepter pour démarrer notre collaboration.`);
            // Using J.A's number as the default primary contact for acceptation
            acceptBtn.href = `https://wa.me/33617104981?text=${message}`;
            acceptBtn.target = "_blank";
        }
    } else {
        // Default behavior if no client is specified
        if (displayElement) {
            displayElement.textContent = `sur-mesure`;
        }
        if (acceptBtn) {
            const message = encodeURIComponent(`Bonjour J.A & Alpha. J'ai lu votre proposition d'accompagnement et je souhaite l'accepter pour démarrer notre collaboration.`);
            acceptBtn.href = `https://wa.me/33617104981?text=${message}`;
            acceptBtn.target = "_blank";
        }
    }


    /* =========================================
       Back to Top Button Visibility
       ========================================= */
    const backToTopBtn = document.getElementById('back-to-top');

    window.addEventListener('scroll', () => {
        if (window.scrollY > 300) {
            if (backToTopBtn) backToTopBtn.classList.add('visible');
        } else {
            if (backToTopBtn) backToTopBtn.classList.remove('visible');
        }
    });

    if (backToTopBtn) {
        backToTopBtn.addEventListener('click', () => {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }

    /* =========================================
       Scroll Animations (Intersection Observer)
       ========================================= */
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.15
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('appear');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    document.querySelectorAll('.fade-in, .slide-up').forEach(element => {
        observer.observe(element);
    });

    /* =========================================
       Background Music Toggle
       ========================================= */
    const bgMusic = document.getElementById('bg-music');
    const musicToggleBtn = document.getElementById('music-toggle');

    if (bgMusic && musicToggleBtn) {
        musicToggleBtn.addEventListener('click', () => {
            if (bgMusic.paused) {
                bgMusic.play();
                musicToggleBtn.innerHTML = '<i class="fa-solid fa-pause"></i>';
                musicToggleBtn.classList.add('playing');
            } else {
                bgMusic.pause();
                musicToggleBtn.innerHTML = '<i class="fa-solid fa-music"></i>';
                musicToggleBtn.classList.remove('playing');
            }
        });
    }

    /* =========================================
       Methodology Logic (Removed - Now pure CSS/HTML)
       ========================================= */

    /* =========================================
       Dynamic Gallery & Lightbox Logic
       ========================================= */
    const galleryContainer = document.getElementById('gallery-container');
    const lightbox = document.getElementById('lightbox');
    const lightboxClose = document.getElementById('lightbox-close');
    let lightboxContent = null;
    
    if (lightbox) {
        lightboxContent = lightbox.querySelector('.lightbox-content');
        
        // Close lightbox function
        const closeLightbox = () => {
            lightbox.classList.remove('active');
            setTimeout(() => {
                lightboxContent.innerHTML = '';
            }, 300);
        };
        
        lightboxClose.addEventListener('click', closeLightbox);
        
        lightbox.addEventListener('click', (e) => {
            if (e.target === lightbox) {
                closeLightbox();
            }
        });
        
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && lightbox.classList.contains('active')) {
                closeLightbox();
            }
        });
    }

    // Fetch and render gallery
    if (galleryContainer) {
        fetch('data/galeria.json')
            .then(response => {
                if (!response.ok) {
                    throw new Error('Impossible de charger la galerie.');
                }
                return response.json();
            })
            .then(data => {
                galleryContainer.innerHTML = ''; // Clear loading text
                
                if (data.length === 0) {
                    galleryContainer.innerHTML = '<p class="text-center" style="grid-column: 1/-1;">Aucune réalisation pour le moment.</p>';
                    return;
                }

                data.forEach((item, index) => {
                    // Create gallery item element
                    const delay = (index % 4) * 0.1; // Staggered animation
                    const div = document.createElement('div');
                    div.className = 'gallery-item glass-card fade-in appear'; // 'appear' added directly to bypass intersection observer if loaded late
                    div.style.animationDelay = `${delay}s`;
                    div.setAttribute('data-src', item.src);
                    div.setAttribute('data-type', item.type);
                    
                    const iconClass = item.type === 'video' ? 'fa-play' : 'fa-expand';
                    const fallbackText = item.title ? item.title.replace(/\s+/g, '+') : 'Image';
                    
                    div.innerHTML = `
                        <img src="${item.thumbnail}" alt="${item.alt}" onerror="this.src='https://placehold.co/600x400/212121/FFF?text=${fallbackText}'">
                        <div class="gallery-overlay">
                            <span class="gallery-tag">${item.title}</span>
                            <i class="fa-solid ${iconClass} gallery-icon"></i>
                        </div>
                    `;
                    
                    // Attach click listener for lightbox
                    div.addEventListener('click', () => {
                        if (!lightbox || !lightboxContent) return;
                        
                        lightboxContent.innerHTML = ''; 
                        
                        if (item.type === 'video') {
                            const video = document.createElement('video');
                            video.src = item.src;
                            video.controls = true;
                            video.autoplay = true;
                            lightboxContent.appendChild(video);
                        } else {
                            const img = document.createElement('img');
                            img.src = item.src;
                            lightboxContent.appendChild(img);
                        }
                        
                        lightbox.classList.add('active');
                    });
                    
                    galleryContainer.appendChild(div);
                });
            })
            .catch(error => {
                console.error('Erreur galerie:', error);
                galleryContainer.innerHTML = '<p class="text-center text-muted" style="grid-column: 1/-1;">Les réalisations sont en cours de mise à jour.</p>';
            });
    }

    /* =========================================
       Fetch and render reviews (Avis)
       ========================================= */
    const reviewsContainer = document.getElementById('reviews-container');
    if (reviewsContainer) {
        fetch('data/reviews.json')
            .then(response => {
                if (!response.ok) throw new Error('Impossible de charger les avis.');
                return response.json();
            })
            .then(data => {
                reviewsContainer.innerHTML = ''; // Clear loading text
                
                data.forEach((review, index) => {
                    const delay = (index % 4) * 0.1;
                    const div = document.createElement('div');
                    div.className = 'review-card slide-up appear';
                    div.style.animationDelay = `${delay}s`;
                    
                    const stars = Array(review.rating).fill('<i class="fa-solid fa-star"></i>').join('');
                    const initial = review.author_name.charAt(0).toUpperCase();
                    
                    div.innerHTML = `
                        <div class="review-header">
                            <div class="reviewer-avatar">${initial}</div>
                            <div class="reviewer-info">
                                <h4>${review.author_name}</h4>
                                <div class="review-meta"><i class="fa-brands fa-google" style="color: #4285F4; margin-right: 5px;"></i> Avis Google</div>
                            </div>
                        </div>
                        <div class="review-stars">${stars}</div>
                        <p class="review-text">"${review.text}"</p>
                        <span class="review-date">${review.relative_time_description}</span>
                    `;
                    
                    reviewsContainer.appendChild(div);
                });

                // Carousel Logic
                let currentIndex = 0;
                const prevBtn = document.getElementById('prev-review');
                const nextBtn = document.getElementById('next-review');
                
                const updateCarousel = () => {
                    if (!reviewsContainer.children.length) return;
                    
                    // Determine how many cards are visible based on screen width
                    let cardsVisible = 3;
                    if (window.innerWidth <= 992) cardsVisible = 2;
                    if (window.innerWidth <= 768) cardsVisible = 1;
                    
                    // Prevent sliding past the end
                    const maxIndex = Math.max(0, reviewsContainer.children.length - cardsVisible);
                    if (currentIndex > maxIndex) currentIndex = maxIndex;
                    if (currentIndex < 0) currentIndex = 0;
                    
                    const cardWidth = reviewsContainer.children[0].offsetWidth + 20; // 20px gap
                    reviewsContainer.style.transform = `translateX(-${currentIndex * cardWidth}px)`;
                };

                if (nextBtn && prevBtn) {
                    nextBtn.addEventListener('click', () => {
                        let cardsVisible = 3;
                        if (window.innerWidth <= 992) cardsVisible = 2;
                        if (window.innerWidth <= 768) cardsVisible = 1;
                        
                        const maxIndex = reviewsContainer.children.length - cardsVisible;
                        if (currentIndex < maxIndex) {
                            currentIndex++;
                            updateCarousel();
                        }
                    });
                    
                    prevBtn.addEventListener('click', () => {
                        if (currentIndex > 0) {
                            currentIndex--;
                            updateCarousel();
                        }
                    });
                }
                
                window.addEventListener('resize', updateCarousel);
                
                // Set initial state
                setTimeout(updateCarousel, 100);

            })
            .catch(error => {
                console.error('Erreur avis:', error);
                reviewsContainer.innerHTML = '<p class="text-center text-muted" style="grid-column: 1/-1;">Les avis sont en cours de mise à jour.</p>';
            });
    }

    /* =========================================
       PDF Generation Logic (html2pdf.js)
       ========================================= */
    const generatePdfBtn = document.getElementById('generate-pdf');
    if (generatePdfBtn) {
        generatePdfBtn.addEventListener('click', () => {
            const element = document.getElementById('pdf-content');
            
            // Add a class temporarily to adjust styles for PDF if needed
            document.body.classList.add('generating-pdf');
            
            const originalText = generatePdfBtn.innerHTML;
            generatePdfBtn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Génération en cours...';
            generatePdfBtn.disabled = true;

            const opt = {
                margin:       [0, 0, 0, 0],
                filename:     clientName ? `Proposition_JA_Alpha_${clientName}.pdf` : 'Proposition_JA_Alpha.pdf',
                image:        { type: 'jpeg', quality: 0.98 },
                html2canvas:  { scale: 2, useCORS: true, logging: false },
                jsPDF:        { unit: 'in', format: 'a4', orientation: 'portrait' }
            };

            html2pdf().set(opt).from(element).save().then(() => {
                generatePdfBtn.innerHTML = originalText;
                generatePdfBtn.disabled = false;
                document.body.classList.remove('generating-pdf');
            }).catch(err => {
                console.error("Error generating PDF", err);
                generatePdfBtn.innerHTML = originalText;
                generatePdfBtn.disabled = false;
                document.body.classList.remove('generating-pdf');
                alert("Une erreur s'est produite lors de la génération du PDF.");
            });
        });
    }
});
