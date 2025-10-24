        // Navbar scroll effect
        window.addEventListener('scroll', function() {
            const navbar = document.querySelector('.navbarr');
            if (window.scrollY > 50) {
                navbar.classList.add('scrolled');
            } else {
                navbar.classList.remove('scrolled');
            }
        });

        // Active nav link on scroll
        const sections = document.querySelectorAll('section[id]');
        const navLinks = document.querySelectorAll('.nav-link');

        window.addEventListener('scroll', () => {
            let current = '';
            sections.forEach(section => {
                const sectionTop = section.offsetTop;
                const sectionHeight = section.clientHeight;
                if (scrollY >= (sectionTop - 200)) {
                    current = section.getAttribute('id');
                }
            });

            navLinks.forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('href') === `#${current}`) {
                    link.classList.add('active');
                }
            });
        });


// floating button
  const floatingContainer = document.querySelector('.floating-container');
  const floatingButton = document.querySelector('.floating-button');

  floatingButton.addEventListener('click', () => {
    floatingContainer.classList.toggle('active');
  });

// alert and button loading
   document.getElementById("appointmentForm").addEventListener("submit", function(event) {
   event.preventDefault();

   const btn = document.querySelector(".app-btn");
   const alertBox = document.getElementById("centerAlert");

   // tombol jadi loading
   btn.disabled = true;
   btn.innerHTML = '<span class="spinner-border spinner-border-sm me-2"></span>Submitting...';

   setTimeout(() => {
      btn.disabled = false;
      btn.innerHTML = '<i class="bi bi-calendar-check me-2"></i>Book Appointment';
      document.getElementById("appointmentForm").reset();

      // tampilkan alert
      alertBox.classList.add("show");

      // otomatis hilang setelah 3 detik
      setTimeout(() => {
         alertBox.classList.remove("show");
         setTimeout(() => {
         alertBox.style.display = "none";
         }, 400);
      }, 3000);
   }, 2000);
   });