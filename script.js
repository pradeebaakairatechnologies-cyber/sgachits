    // Initialize AOS
    AOS.init({
      duration: 800,
      once: true
    });

    // Navbar scroll effect
    window.addEventListener('scroll', function() {
      const navbar = document.getElementById('mainNavbar');
      if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
      } else {
        navbar.classList.remove('scrolled');
      }
    });

/* TAB TEXT SWITCH */
const items = document.querySelectorAll("#featureTabs li");
const box = document.getElementById("featureText");

items.forEach(li=>{
  li.addEventListener("click", ()=>{
    items.forEach(i=>i.classList.remove("active"));
    li.classList.add("active");
    box.innerText = li.getAttribute("data-text");
  });
});


  const slider = document.getElementById('heroSlider');

  slider.addEventListener('slid.bs.carousel', function () {
    document.querySelectorAll('.hero-overlay h1 span').forEach(el => {
      el.style.animation = 'none';
      el.offsetHeight; // trigger reflow
      el.style.animation = '';
    });
  });



const slider1 = document.getElementById("heroSlider");

slider1.addEventListener("slide.bs.carousel", () => {
  const texts = document.querySelectorAll(".hero-overlay.right *");
  texts.forEach(el => {
    el.style.animation = "none";
    void el.offsetHeight; // restart animation
    el.style.animation = "";
  });
});      


        function animateCounter(element) {
            const target = parseInt(element.getAttribute('data-target'));
            const duration = 2000; // 2 seconds
            const increment = target / (duration / 16); // 60 FPS
            let current = 0;

            const updateCounter = () => {
                current += increment;
                if (current < target) {
                    element.textContent = Math.floor(current);
                    requestAnimationFrame(updateCounter);
                } else {
                    element.textContent = target;
                }
            };

            updateCounter();
        }

        // Intersection Observer for counter animation
        const observerOptions = {
            threshold: 0.5,
            rootMargin: '0px'
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const counters = entry.target.querySelectorAll('.stat-number');
                    counters.forEach(counter => {
                        if (counter.textContent === '0') {
                            animateCounter(counter);
                        }
                    });
                    observer.unobserve(entry.target);
                }
            });
        }, observerOptions);

        // Observe the stats section
        const statsSection = document.querySelector('.stats-section');
        observer.observe(statsSection);



        document.querySelectorAll('.faq-question').forEach(question => {
    question.addEventListener('click', () => {
        const item = question.parentElement;
        const icon = question.querySelector('.faq-icon');
        const isOpen = item.classList.contains('active');

        document.querySelectorAll('.faq-item').forEach(i => {
            i.classList.remove('active');
            i.querySelector('.faq-icon').textContent = '+';
        });

        if (!isOpen) {
            item.classList.add('active');
            icon.textContent = '−';
        }
    });
});