document.addEventListener("DOMContentLoaded", () => {
    const searchInput = document.getElementById("search");
    const genreFilter = null;
    const bookList = document.getElementById("books");
    const favoritesButton = document.querySelector('[data-view="favorites"]');
    const themeButton = document.getElementById("theme");

    let showFavorites = false;

    let favorites = [];

    try {
        const savedFavorites = JSON.parse(
            localStorage.getItem("favorites") || "[]"
        );
    
        if (Array.isArray(savedFavorites)) {
            favorites = savedFavorites;
        }
    } catch (error) {
        localStorage.removeItem("favorites");
        console.warn("Favorites reset:", error);
    }

    const books = [
        {
            id: 1,
            title: "Атомные привычки",
            author: "James Clear",
            genre: "Self-development",
            description: "An easy and proven way to build good habits.",
            cover: "./covers/Атомные привычки.jpg",
            file: "./books/atlas_shrugged.epub"
        },
        {
            id: 2,
            title: "The Psychology of Money",
            author: "Morgan Housel",
            genre: "Finance",
            description: "Timeless lessons on wealth, greed and happiness."
        },
        {
            id: 3,
            title: "Deep Work",
            author: "Cal Newport",
            genre: "Productivity",
            description: "Rules for focused success in a distracted world."
        },
        {
            id: 4,
            title: "Rich Dad Poor Dad",
            author: "Robert Kiyosaki",
            genre: "Finance",
            description: "What the rich teach their kids about money."
        },
        {
            id: 5,
            title: "48 законов власти",
            author: "Robert Greene",
            genre: "Psychology",
            description: "Lessons about power, strategy and human behavior.",
            file: "./books/Искусство_любить.epub",
            cover: "./covers/48_laws_of_power.jpg"
        },
        {
            id: 6,
            title: "Can't Hurt Me",
            author: "David Goggins",
            genre: "Motivation",
            description: "Master your mind and overcome difficult challenges."
        },
        {
            id: 7,
            title: "The Alchemist",
            author: "Paulo Coelho",
            genre: "Fiction",
            description: "A story about following your dreams."
        },
        {
            id: 8,
            title: "Think and Grow Rich",
            author: "Napoleon Hill",
            genre: "Business",
            description: "Ideas about success, ambition and achievement."
        }
    ];

    function escapeHTML(value) {
        return String(value)
            .replaceAll("&", "&amp;")
            .replaceAll("<", "&lt;")
            .replaceAll(">", "&gt;")
            .replaceAll('"', "&quot;")
            .replaceAll("'", "&#039;");
    }

    function renderBooks() {
        if (!bookList) return;

        const search = searchInput
            ? searchInput.value.toLowerCase().trim()
            : "";

        const genre = genreFilter
            ? genreFilter.value
            : "all";

        const filteredBooks = books.filter(book => {
            const matchesSearch =
                book.title.toLowerCase().includes(search) ||
                book.author.toLowerCase().includes(search);

            const matchesGenre =
                !genre ||
                genre.toLowerCase() === "all" ||
                book.genre === genre;

            const matchesFavorites =
                !showFavorites ||
                favorites.includes(book.id);

            return matchesSearch &&
                matchesGenre &&
                matchesFavorites;
        });

        if (filteredBooks.length === 0) {
            bookList.innerHTML = "<p>No books found.</p>";
            return;
        }

        bookList.innerHTML = filteredBooks.map(book => `
            <div class="book-card">
            
                <div class="book-cover">
                    ${book.cover
                        ? `<img src="${escapeHTML(book.cover)}"
                                alt="${escapeHTML(book.title)}"
                                loading="lazy">`
                        : "📚"}
                </div>

                <h3>${escapeHTML(book.title)}</h3>

                <p>${escapeHTML(book.author)}</p>

                <p>${escapeHTML(book.genre)}</p>

                <p>${escapeHTML(book.description)}</p>
                ${book.file ? `
                    <a
                        class="download-btn"
                        href="${escapeHTML(book.file)}"
                        download
                    >
                        <span>Скачать</span>
                        <span>↓</span>
                    </a>
                ` : `
                    <span class="download-btn disabled">
                        Скоро появится
                    </span>
                `}

                <button
                    class="favorite-btn"
                    data-id="${book.id}"
                >
                    ${
                        favorites.includes(book.id)
                            ? "❤️"
                            : "🤍"
                    }
                </button>
            </div>
        `).join("");
    }

    if (bookList) {
        bookList.addEventListener("click", event => {
            const button = event.target.closest(".favorite-btn");

            if (!button) return;

            const id = Number(button.dataset.id);

            if (favorites.includes(id)) {
                favorites = favorites.filter(
                    item => item !== id
                );
            } else {
                favorites.push(id);
            }

            localStorage.setItem(
                "favorites",
                JSON.stringify(favorites)
            );

            renderBooks();
        });
    }

    if (searchInput) {
        searchInput.addEventListener("input", renderBooks);
    }

    if (genreFilter) {
        genreFilter.addEventListener("change", renderBooks);
    }

    if (favoritesButton) {
        favoritesButton.addEventListener("click", () => {
            showFavorites = !showFavorites;

            favoritesButton.classList.toggle(
                "active",
                showFavorites
            );

            renderBooks();
        });
    }

    const savedTheme = localStorage.getItem("theme");

if (savedTheme === "dark") {
    document.body.classList.add("dark-mode");
}

function updateThemeIcon() {
    if (themeButton) {
        themeButton.textContent =
            document.body.classList.contains("dark-mode")
            ? "☀️"
            : "🌙";
    }
}

if (themeButton) {
    themeButton.addEventListener("click", () => {
        document.body.classList.toggle("dark-mode");

        const isDark =
            document.body.classList.contains("dark-mode");

        localStorage.setItem(
            "theme",
            isDark ? "dark" : "light"
        );

        updateThemeIcon();
    });
}

updateThemeIcon();

    renderBooks();
});
