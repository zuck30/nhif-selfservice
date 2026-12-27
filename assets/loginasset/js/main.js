$(document).ready(function () {

    const signInButton = $('#signInButton');
    const submitButton = $('#submitButton');

    let currentSlide = 0;
    const slides = $('.slider-item');
    const totalSlides = slides.length;
    const dots = $('.pagination-dot');
    let slideInterval;

    function showSlide(index) {
        slides.eq(currentSlide).fadeOut(1500);
        dots.eq(currentSlide).removeClass('active');
        currentSlide = index;
        slides.eq(currentSlide).fadeIn(1500);
        dots.eq(currentSlide).addClass('active');
    }

    function nextSlide() {
        let nextIndex = (currentSlide + 1) % totalSlides;
        showSlide(nextIndex);
    }

    function prevSlide() {
        let prevIndex = (currentSlide - 1 + totalSlides) % totalSlides;
        showSlide(prevIndex);
    }

    function startSlideShow() {
        slideInterval = setInterval(nextSlide, 7000);
    }

    function stopSlideShow() {
        clearInterval(slideInterval);
    }

    // Initialize the slider
    slides.eq(currentSlide).show();
    dots.eq(currentSlide).addClass('active');
    startSlideShow();

    // Set up pagination dots
    dots.click(function() {
        let index = $(this).index();
        showSlide(index);
    });

    // Set up navigation arrows
    $('#nextSlide').click(function() {
        nextSlide();
    });

    $('#prevSlide').click(function() {
        prevSlide();
    });

    // Pause on hover
    $('.slider-wrapper').hover(stopSlideShow, startSlideShow);

    function checkFormCompletion() {
        const username = $('#username').val().trim();
        const password = $('#password').val().trim();
        if (username && password) {
            signInButton.prop('disabled', false);
        } else {
            signInButton.prop('disabled', true);
        }
    }

    function checkFormCompletionForgetPassword() {
        const membershipNo = $('#membershipNo').val().trim();
        if (membershipNo) {
            submitButton.prop('disabled', false);
        } else {
            submitButton.prop('disabled', true);
        }
    }

    function signIn() {
        // Show loader
        document.getElementById("loader").classList.remove("hidden");
        document.getElementById("buttonText").classList.add("hidden");
        document.getElementById("signInButton").classList.add("opacity-50", "cursor-not-allowed");

        // Simulate form submission delay (use AJAX to send real requests)
        setTimeout(() => {
            document.getElementById("loader").classList.add("hidden");
            document.getElementById("buttonText").classList.remove("hidden");
            document.getElementById("signInButton").classList.remove("opacity-50", "cursor-not-allowed");
        }, 3000);
    }

    $('#signInButton').on('click',signIn);
    // Event listeners for form input changes
   // $('#username, #password').on('input', checkFormCompletion);
   // $('#membershipNo').on('input', checkFormCompletionForgetPassword);

    $('#togglePassword').on('click', function () {
        var passwordField = $('#password');
        var type = passwordField.attr('type') === 'password' ? 'text' : 'password';
        passwordField.attr('type', type);

        // Change the SVG icon based on the password visibility
        if (type === 'password') {
            $(this).html(`
            <svg xmlns="http://www.w3.org/2000/svg" fill="#bbb" stroke="#bbb" class="w-6 h-6" viewBox="0 0 128 128">
                <path d="M64 104C22.127 104 1.367 67.496.504 65.943a4 4 0 0 1 0-3.887C1.367 60.504 22.127 24 64 24s62.633 36.504 63.496 38.057a4 4 0 0 1 0 3.887C126.633 67.496 105.873 104 64 104zM8.707 63.994C13.465 71.205 32.146 96 64 96c31.955 0 50.553-24.775 55.293-31.994C114.535 56.795 95.854 32 64 32 32.045 32 13.447 56.775 8.707 63.994zM64 88c-13.234 0-24-10.766-24-24s10.766-24 24-24 24 10.766 24 24-10.766 24-24 24zm0-40c-8.822 0-16 7.178-16 16s7.178 16 16 16 16-7.178 16-16-7.178-16-16-16z" data-original="#000000"></path>
            </svg>
            `);
        } else {
            $(this).html(`
                <svg id="togglePassword" class="w-6 h-6 text-slate-500" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24">
                    <path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3.933 13.909A4.357 4.357 0 0 1 3 12c0-1 4-6 9-6m7.6 3.8A5.068 5.068 0 0 1 21 12c0 1-3 6-9 6-.314 0-.62-.014-.918-.04M5 19 19 5m-4 7a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z"/>
                </svg>
            `);
        }
    });

});