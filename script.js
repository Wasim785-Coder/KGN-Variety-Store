document.addEventListener('DOMContentLoaded', function() {
    // Mobile Menu Toggle
    const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
    const navMenu = document.querySelector('nav ul');
    
    mobileMenuBtn.addEventListener('click', function() {
        navMenu.classList.toggle('show');
    });

    // Smooth Scrolling for Navigation Links (updated version)
    document.querySelectorAll('nav a').forEach(anchor => {
        // Skip admin link and other external links
        if (anchor.classList.contains('no-smooth-scroll')) return;
        if (anchor.getAttribute('href').startsWith('http')) return;
        
        anchor.addEventListener('click', function(e) {
            const targetId = this.getAttribute('href');
            
            // Only prevent default for anchor links
            if (targetId.startsWith('#')) {
                e.preventDefault();
                const targetElement = document.querySelector(targetId);
                if (targetElement) {
                    window.scrollTo({
                        top: targetElement.offsetTop - 70,
                        behavior: 'smooth'
                    });
                }
                navMenu.classList.remove('show');
            }
            // Regular links will follow their href normally
        });
    });
    
    // Header Scroll Effect
    window.addEventListener('scroll', function() {
        const header = document.querySelector('header');
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    // Hero Carousel Functionality
    const carouselSlides = document.querySelectorAll('.carousel-slide');
    const carouselIndicators = document.querySelectorAll('.carousel-indicators .indicator');
    const carouselPrevBtn = document.querySelector('.hero-carousel .prev');
    const carouselNextBtn = document.querySelector('.hero-carousel .next');
    let currentCarouselSlide = 0;
    let autoSlideInterval;

    function showCarouselSlide(index) {
        // Hide all slides
        carouselSlides.forEach(slide => slide.classList.remove('active'));
        carouselIndicators.forEach(indicator => indicator.classList.remove('active'));
        
        // Show current slide
        carouselSlides[index].classList.add('active');
        carouselIndicators[index].classList.add('active');
        currentCarouselSlide = index;
    }

    function nextCarouselSlide() {
        const nextIndex = (currentCarouselSlide + 1) % carouselSlides.length;
        showCarouselSlide(nextIndex);
    }

    function prevCarouselSlide() {
        const prevIndex = (currentCarouselSlide - 1 + carouselSlides.length) % carouselSlides.length;
        showCarouselSlide(prevIndex);
    }

    function startAutoSlide() {
        autoSlideInterval = setInterval(nextCarouselSlide, 5000);
    }

    function stopAutoSlide() {
        clearInterval(autoSlideInterval);
    }

    // Event Listeners for Hero Carousel
    if (carouselNextBtn) {
        carouselNextBtn.addEventListener('click', () => {
            nextCarouselSlide();
            stopAutoSlide();
            startAutoSlide();
        });
    }

    if (carouselPrevBtn) {
        carouselPrevBtn.addEventListener('click', () => {
            prevCarouselSlide();
            stopAutoSlide();
            startAutoSlide();
        });
    }

    if (carouselIndicators.length > 0) {
        carouselIndicators.forEach((indicator, index) => {
            indicator.addEventListener('click', () => {
                showCarouselSlide(index);
                stopAutoSlide();
                startAutoSlide();
            });
        });
    }

    // Initialize carousel and start auto-slide
    if (carouselSlides.length > 0) {
        showCarouselSlide(0);
        startAutoSlide();

        // Pause auto-slide when hovering over carousel
        document.querySelector('.hero-carousel')?.addEventListener('mouseenter', stopAutoSlide);
        document.querySelector('.hero-carousel')?.addEventListener('mouseleave', startAutoSlide);
    }
    
    // Product Filtering
    const categoryBtns = document.querySelectorAll('.category-btn');
    const productGrid = document.getElementById('productGrid');
    
    // Sample product data with correct image URLs
    const products = [
        { 
            id: 1, 
            name: 'Premium Rice', 
            price: '₹89', 
            category: 'groceries', 
            image: 'https://images.unsplash.com/photo-1598373182133-52452d3e49f4?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80'
        },
        // ... (rest of your product data remains the same)
           { 
            id: 2, 
            name: 'Wheat Flour', 
            price: '₹55', 
            category: 'groceries', 
            image: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80'
        },
        { 
            id: 3, 
            name: 'Potato Chips', 
            price: '₹20', 
            category: 'snacks', 
            image: 'https://images.unsplash.com/photo-1575089976121-8ed7b2a54265?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80'
        },
        { 
            id: 4, 
            name: 'Biscuits', 
            price: '₹15', 
            category: 'snacks', 
            image: 'https://images.unsplash.com/photo-1581235720520-9269dd48a167?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80'
        },
        { 
            id: 5, 
            name: 'Mineral Water', 
            price: '₹20', 
            category: 'beverages', 
            image: 'https://images.unsplash.com/photo-1561047029-3000c68339ca?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80'
        },
        { 
            id: 6, 
            name: 'Soft Drink', 
            price: '₹40', 
            category: 'beverages', 
            image: 'https://images.unsplash.com/photo-1554866585-cd94860890b7?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80'
        },
        { 
            id: 7, 
            name: 'Dish Soap', 
            price: '₹35', 
            category: 'household', 
            image: 'https://images.unsplash.com/photo-1598300042247-d088f8ab3a91?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80'
        },
        { 
            id: 8, 
            name: 'Laundry Detergent', 
            price: '₹150', 
            category: 'household', 
            image: 'https://images.unsplash.com/photo-1600857544200-b2f666a9a2ec?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80'
        },
    ];
    
    // Display all products initially
    function displayProducts(productsToDisplay) {
        if (!productGrid) return;
        
        productGrid.innerHTML = '';
        
        productsToDisplay.forEach(product => {
            const productCard = document.createElement('div');
            productCard.className = 'product-card';
            productCard.innerHTML = `
                <div class="product-img">
                    <img src="${product.image}" alt="${product.name}">
                    <span class="product-category">${product.category.charAt(0).toUpperCase() + product.category.slice(1)}</span>
                </div>
                <div class="product-info">
                    <h3>${product.name}</h3>
                    <div class="product-price">${product.price}</div>
                    <button class="add-to-cart">Add to Cart</button>
                </div>
            `;
            
            productGrid.appendChild(productCard);
        });
    }

    if (categoryBtns.length > 0 && productGrid) {
        displayProducts(products);
        
        // Filter products by category
        categoryBtns.forEach(btn => {
            btn.addEventListener('click', function() {
                // Remove active class from all buttons
                categoryBtns.forEach(btn => btn.classList.remove('active'));
                
                // Add active class to clicked button
                this.classList.add('active');
                
                const category = this.dataset.category;
                
                if (category === 'all') {
                    displayProducts(products);
                } else {
                    const filteredProducts = products.filter(product => product.category === category);
                    displayProducts(filteredProducts);
                }
            });
        });
    }

    // Ticket Booking Functionality
    const ticketForm = document.getElementById('ticketForm');
    const bookingModal = document.getElementById('bookingModal');
    const closeModal = document.querySelector('#bookingModal .close-modal');
    const printTicketBtn = document.getElementById('printTicket');

    if (ticketForm) {
        ticketForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Get form values
            const ticketType = document.getElementById('ticketType').value;
            const bookingDate = document.getElementById('bookingDate').value;
            const bookingTime = document.getElementById('bookingTime').value;
            const ticketQuantity = document.getElementById('ticketQuantity').value;
            const customerName = document.getElementById('customerName').value;
            const customerEmail = document.getElementById('customerEmail').value;
            
            // Generate random booking ID
            const bookingId = 'KGN' + Math.floor(Math.random() * 1000000);
            
            // Format date for display
            const formattedDate = new Date(bookingDate).toLocaleDateString('en-US', {
                weekday: 'long',
                year: 'numeric',
                month: 'long',
                day: 'numeric'
            });
            
            // Format time slot for display
            let formattedTime = '';
            switch(bookingTime) {
                case 'morning': formattedTime = 'Morning (9AM - 12PM)'; break;
                case 'afternoon': formattedTime = 'Afternoon (12PM - 3PM)'; break;
                case 'evening': formattedTime = 'Evening (3PM - 6PM)'; break;
            }
            
            // Format ticket type for display
            let formattedType = '';
            switch(ticketType) {
                case 'general': formattedType = 'General Admission'; break;
                case 'priority': formattedType = 'Priority Shopping'; break;
                case 'vip': formattedType = 'VIP Experience'; break;
            }
            
            // Update confirmation modal
            document.getElementById('confirmationId').textContent = bookingId;
            document.getElementById('confirmationType').textContent = formattedType;
            document.getElementById('confirmationDate').textContent = formattedDate;
            document.getElementById('confirmationTime').textContent = formattedTime;
            document.getElementById('confirmationQuantity').textContent = ticketQuantity;
            
            // Show confirmation modal
            if (bookingModal) bookingModal.classList.add('active');
            
            // Reset form
            ticketForm.reset();
        });
    }

    if (closeModal && bookingModal) {
        closeModal.addEventListener('click', function() {
            bookingModal.classList.remove('active');
        });
    }

    if (printTicketBtn) {
        printTicketBtn.addEventListener('click', function() {
            window.print();
        });
    }

    // Close modal when clicking outside
    window.addEventListener('click', function(e) {
        if (e.target === bookingModal) {
            bookingModal.classList.remove('active');
        }
    });
    
    // Testimonial Slider
    const testimonials = document.querySelectorAll('.testimonial');
    const testimonialPrevBtn = document.querySelector('.testimonial-slider .slider-prev');
    const testimonialNextBtn = document.querySelector('.testimonial-slider .slider-next');
    let currentTestimonial = 0;
    
    if (testimonials.length > 0) {
        function showTestimonial(index) {
            testimonials.forEach(testimonial => testimonial.classList.remove('active'));
            testimonials[index].classList.add('active');
        }
        
        if (testimonialPrevBtn) {
            testimonialPrevBtn.addEventListener('click', function() {
                currentTestimonial = (currentTestimonial - 1 + testimonials.length) % testimonials.length;
                showTestimonial(currentTestimonial);
            });
        }
        
        if (testimonialNextBtn) {
            testimonialNextBtn.addEventListener('click', function() {
                currentTestimonial = (currentTestimonial + 1) % testimonials.length;
                showTestimonial(currentTestimonial);
            });
        }
        
        // Auto-rotate testimonials
        setInterval(function() {
            currentTestimonial = (currentTestimonial + 1) % testimonials.length;
            showTestimonial(currentTestimonial);
        }, 5000);
    }
    
    // Contact Form Submission
    const contactForm = document.getElementById('contactForm');
    
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Get form values
            const name = this.querySelector('input[type="text"]').value;
            const email = this.querySelector('input[type="email"]').value;
            
            // Simple validation
            if (name && email) {
                alert(`Thank you, ${name}! Your message has been received. We'll contact you soon at ${email}.`);
                this.reset();
            } else {
                alert('Please fill in all required fields.');
            }
        });
    }
    
    // Add to Cart functionality
    if (productGrid) {
        productGrid.addEventListener('click', function(e) {
            if (e.target.classList.contains('add-to-cart')) {
                const productCard = e.target.closest('.product-card');
                if (productCard) {
                    const productName = productCard.querySelector('h3')?.textContent;
                    const productPrice = productCard.querySelector('.product-price')?.textContent;
                    
                    if (productName && productPrice) {
                        alert(`Added ${productName} (${productPrice}) to your cart!`);
                    }
                }
            }
        });
    }
});