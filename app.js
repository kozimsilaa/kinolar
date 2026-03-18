const list = document.querySelector('ul');
const search = document.querySelector('input');
const sortSelect = document.querySelector('.sort');
const genreSelect = document.getElementById('genre-filter');
const formatDate = (janr) => {
    const date = new Date(janr * 1000);
    const day = String(date.getDate()).padStart(2, '0');
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const year = date.getFullYear();
    return `${day}.${month}.${year}`;
};

const renderGenres = (genres = []) => {
    return genres.map(g => `<div class="tog">#${g}</div>`).join('');
};

const createMovieHTML = (movie) => {
    const date = formatDate(movie.release_date);
    return `
        <div class="movie-card">
            <div class="container__card">
                <img src="${movie.poster}" alt="${movie.title}">
                <span class="shadow"></span>
                <div class="content">
                    <h1>${movie.title}</h1>
                    <p class="date">${date}</p>
                    <div class="stars">
                        <span class="fa fa-star checked"></span>
                        <span class="fa fa-star checked"></span>
                        <span class="fa fa-star checked"></span>
                        <span class="fa fa-star checked"></span>
                        <span class="fa fa-star"></span>
                    </div>
                    <div class="hex-tag">
                        ${renderGenres(movie.genres)}
                    </div>
                </div>
            </div>
    <a href="./details.html?id=${movie.id}" class="more">See more</a>

        </div>
    `;
};

const render = (items = []) => {
    if (!Array.isArray(items)) items = [];
    const html = items.map(createMovieHTML).join('');
    list.innerHTML = html;
};

const getFilteredAndSorted = () => {
    let result = Array.isArray(movies) ? movies.slice() : [];

    const q = (search.value || '').toLowerCase().trim();
    const genre = (genreSelect?.value || '').trim();
    const sortOrder = sortSelect?.value || '';

    if (q) {
        result = result.filter(m => String(m.title).toLowerCase().includes(q));
    }

    if (genre) {
        result = result.filter(m => Array.isArray(m.genres) && m.genres.includes(genre));
    }

    if (sortOrder === 'A-Z') {
        result.sort((a, b) => a.title.localeCompare(b.title));
    } else if (sortOrder === 'Z-A') {
        result.sort((a, b) => b.title.localeCompare(a.title));
    }

    return result;
};

const applyFilters = () => render(getFilteredAndSorted());

search.addEventListener('input', applyFilters);
if (sortSelect) sortSelect.addEventListener('change', applyFilters);
if (genreSelect) genreSelect.addEventListener('change', applyFilters);

render(movies);
