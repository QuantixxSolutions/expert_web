// Wait for the document to be fully loaded
$(document).ready(function() {
    // Mobile menu toggle
    $('.menu-toggle').click(function() {
        $('.navbar').toggleClass('active');
    });
    
    // Dropdown menu for mobile
    $('.dropdown > a').click(function(e) {
        if ($(window).width() < 768) {
            e.preventDefault();
            $(this).parent().toggleClass('active');
        }
    });
    
    // Testimonial slider
    var currentTestimonial = 0;
    var testimonials = $('.testimonial');
    var dots = $('.dot');
    
    function showTestimonial(index) {
        testimonials.removeClass('active');
        dots.removeClass('active');
        
        $(testimonials[index]).addClass('active');
        $(dots[index]).addClass('active');
        currentTestimonial = index;
    }
    
    // Click on dots
    $('.dot').click(function() {
        var index = $(this).data('index');
        showTestimonial(index);
    });
    
    // Auto rotate testimonials
    setInterval(function() {
        currentTestimonial = (currentTestimonial + 1) % testimonials.length;
        showTestimonial(currentTestimonial);
    }, 5000);
    
    // Animate stats counter
    function animateValue(element, start, end, duration) {
        var range = end - start;
        var current = start;
        var increment = end > start ? 1 : -1;
        var stepTime = Math.abs(Math.floor(duration / range));
        var timer = setInterval(function() {
            current += increment;
            $(element).text(current);
            if (current == end) {
                clearInterval(timer);
            }
        }, stepTime);
    }
    
    // Check if stats element is in viewport
    function isElementInViewport(el) {
        var rect = el.getBoundingClientRect();
        return (
            rect.top >= 0 &&
            rect.left >= 0 &&
            rect.bottom <= (window.innerHeight || document.documentElement.clientHeight) &&
            rect.right <= (window.innerWidth || document.documentElement.clientWidth)
        );
    }
    
    // Animate stats when in viewport
    var statsAnimated = false;
    
    function checkStats() {
        if ($('.stats').length && !statsAnimated) {
            if (isElementInViewport($('.stats')[0])) {
                $('.stat-item h3').each(function() {
                    var endValue = parseInt($(this).data('count'));
                    animateValue(this, 0, endValue, 2000);
                });
                statsAnimated = true;
            }
        }
    }
    
    // Check on scroll and load
    $(window).on('scroll load', checkStats);
    
    // FAQ accordion
    $('.faq-question').click(function() {
        $(this).parent().toggleClass('active');
        $(this).parent().siblings().removeClass('active');
    });
    
    // Smooth scrolling for anchor links
    $('a[href^="#"]').on('click', function(e) {
        e.preventDefault();
        
        var target = this.hash;
        var $target = $(target);
        
        $('html, body').animate({
            'scrollTop': $target.offset().top - 80
        }, 800, 'swing');
    });
    
    // Form validation
    $('#contactForm').submit(function(e) {
        e.preventDefault();
        
        var name = $('#name').val();
        var email = $('#email').val();
        var message = $('#message').val();
        
        if (name === '' || email === '' || message === '') {
            alert('Please fill in all required fields.');
            return false;
        }
        
        if (!isValidEmail(email)) {
            alert('Please enter a valid email address.');
            return false;
        }
        
        // Here you would typically send the form data to the server
        alert('Thank you for your message! We will get back to you soon.');
        this.reset();
    });
    
    function isValidEmail(email) {
        var regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return regex.test(email);
    }
    
    // Add animation to elements on scroll
    function animateOnScroll() {
        $('.service-card, .value-item, .team-member, .step, .feature, .benefit-item, .result-item').each(function() {
            if (isElementInViewport(this)) {
                $(this).addClass('animate');
            }
        });
    }
    
    $(window).on('scroll', animateOnScroll);
    animateOnScroll();
    
    // Header scroll effect
    $(window).scroll(function() {
        if ($(this).scrollTop() > 100) {
            $('header').addClass('scrolled');
        } else {
            $('header').removeClass('scrolled');
        }
    });
});