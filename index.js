const searchBox = document.querySelector('.search-box');
const menuToggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav');

menuToggle.addEventListener('click', function () {
    const isExpanded = this.getAttribute('aria-expanded') === 'true';
    this.setAttribute('aria-expanded', String(!isExpanded));
    this.setAttribute('aria-label', isExpanded ? 'Open navigation menu' : 'Close navigation menu');
    nav.classList.toggle('is-open', !isExpanded);
});

nav.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', function () {
        menuToggle.setAttribute('aria-expanded', 'false');
        menuToggle.setAttribute('aria-label', 'Open navigation menu');
        nav.classList.remove('is-open');
    });
});

document.querySelectorAll('.scroll-arrow').forEach(button => {
    const scroller = document.getElementById(button.dataset.scrollTarget);
    if (!scroller) {
        throw new Error(`Scroll target not found: ${button.dataset.scrollTarget}`);
    }

    button.addEventListener('click', function () {
        const direction = Number(this.dataset.scrollDirection);
        scroller.scrollBy({
            left: direction * scroller.clientWidth * 0.8,
            behavior: 'smooth'
        });
    });
});

searchBox.addEventListener('input', function () {
    const query = this.value.toLowerCase();
    const movieCards = document.querySelectorAll('.movie-card, .carousel-item');
    movieCards.forEach(card => {
        const title = card.querySelector('.movie-title').textContent.toLowerCase();
        if(title.includes(query)){
            card.style.display = 'block';
        }else{
            card.style.display = 'none';
        }
    })
});