const searchBox = document.querySelector('.search-box');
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