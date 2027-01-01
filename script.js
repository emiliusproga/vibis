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
            title: "Закон успеха",
            author: "Наполеон Хилл",
            genre: "Саморазвитие",
            description: "Принципы достижения успеха, развития целеустремлённости и личной эффективности.",
            cover: "./covers/Закон_Успеха_Наполеон_Хилл.jpg",
            file: "./books/Закон_Успеха_Наполеон_Хилл.epub"
        },
        {
            id: 2,
            title: "Самый богатый человек в Вавилоне",
            author: "Джордж Клейсон",
            genre: "Финансы",
            description: "Притчи о накоплении денег, разумных инвестициях и финансовой независимости.",
            cover: "./covers/Самый_Богатый_Человек_В_Вавилоне.jpg",
            file: "./books/Самый_Богатый_Человек_В_Вавилоне.epub"
        },
        {
            id: 3,
            title: "Алхимик",
            author: "Пауло Коэльо",
            genre: "Художественная литература",
            description: "История юного пастуха, который отправляется на поиски сокровища и своего предназначения.",
            cover: "./covers/Алхимик.jpg",
            file: "./books/Алхимик.epub"
        },
        {
            id: 4,
            title: "Богатый папа, Бедный папа",
            author: "Роберт Кийосаки",
            genre: "Финансы",
            description: "Книга о финансовой грамотности, активах, пассивах и отношении к деньгам.",
            cover: "./covers/Богатый_Папа_Бедный_Папа.jpg",
            file: "./books/Богатый_Папа_Бедный_Папа.epub"
        },
        {
            id: 5,
            title: "Кафе на краю Земли",
            author: "Джон Стрелеки",
            genre: "Саморазвитие",
            description: "Философская притча о смысле жизни, личных ценностях и поиске своего пути.",
            cover: "./covers/Кафе_На_Краю_Земли.jpg",
            file: "./books/Кафе_На_Краю_Земли.epub"
        },
        {
            id: 6,
            title: "Как завоевывать друзей",
            author: "Дейл Карнеги",
            genre: "Психология",
            description: "Практические советы по общению, установлению доверия и построению отношений.",
            cover: "./covers/Как_Завоёвывать_Друзей.jpg",
            file: "./books/Как_Завоёвывать_Друзей.epub"
        },
        {
            id: 7,
            title: "Клуб 5 часов утра",
            author: "Робин Шарма",
            genre: "Саморазвитие",
            description: "История о силе утренних привычек, дисциплине и управлении временем.",
            cover: "./covers/Клуб_5_Часов_Утра.jpg",
            file: "./books/Клуб_5_Часов_Утра.epub"
        },
        {
            id: 8,
            title: "Магия утра",
            author: "Хэл Элрод",
            genre: "Саморазвитие",
            description: "Метод утренних практик для повышения энергии, концентрации и развития полезных привычек.",
            cover: "./covers/Магия_Утра.jpg",
            file: "./books/Магия_Утра.epub"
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
