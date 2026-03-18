const params = new URLSearchParams(window.location.search);
const id = params.get('id');
let movie = null;

if (Array.isArray(movies)) {
    movie = movies.find(m => m.id === id) || null;
}

const container = document.getElementById('movie-details');

const formatDate = (ts) => {
    if (!ts) return '';
    const d = new Date(ts * 1000);
    return `${String(d.getDate()).padStart(2, '0')}.${String(d.getMonth() + 1).padStart(2, '0')}.${d.getFullYear()}`;
};


if (id) {
    if (!movie) {
        container.innerHTML = '<p>Movie not found.</p>';
    } else {
        container.innerHTML = `
                <div class="movie-detail-card">
                    <img src="${movie.poster}" alt="${movie.title}" style="" />
                    <h1>${movie.title}</h1>
                    <p class="date">${formatDate(movie.release_date)}</p>
                    <p>${movie.overview}</p>
                    <p><strong>Genres:</strong> ${Array.isArray(movie.genres) ? movie.genres.join(', ') : ''}</p>
                    <p><a href="index.html">Back to list</a></p>
                </div>
            `;
    }
} else {
    const listHtml = (Array.isArray(movies) ? movies : []).map(m => `
            <div class="movie-item" style="margin-bottom:16px;">
                <a href="details.html?id=${m.id}" style="display:flex;align-items:center;gap:12px;text-decoration:none;color:inherit;">
                    <img src="${m.poster}" alt="${m.title}" style="width:80px;height:auto;object-fit:cover;border-radius:6px;" />
                    <div>
                        <div style="font-weight:600">${m.title}</div>
                        <div style="font-size:12px;color:#666">${Array.isArray(m.genres) ? m.genres.join(', ') : ''}</div>
                    </div>
                </a>
            </div>
        `).join('');

    container.innerHTML = `<h1>All Movies</h1><div>${listHtml}</div>`;
}


console.log({ id, movie }); 