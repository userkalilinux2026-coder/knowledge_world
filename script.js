
/* =================================
   1. ARTICLE DATABASE
================================= */

const articles = [
    {
        title: "Planet Earth",
        category: "Nature",
        description: "Earth is the third planet from the Sun and home to millions of living species.",
        section: "earth"
    },
    {
        title: "Science",
        category: "Education",
        description: "Science is the systematic study of the natural world through observation and experiments.",
        section: "science"
    },
    {
        title: "Technology",
        category: "Technology",
        description: "Technology uses tools and systems to solve problems and improve human life.",
        section: "technology"
    },
    {
        title: "History",
        category: "Education",
        description: "History is the study of past events, people and civilizations.",
        section: "history"
    },
    {
        title: "Nature",
        category: "Environment",
        description: "Nature includes plants, animals, ecosystems, mountains and oceans.",
        section: "nature"
    }
];


/* =================================
   2. SELECT HTML ELEMENTS
================================= */

const searchForm = document.getElementById("search-form");

const searchInput = document.getElementById("search-input");


/* =================================
   3. SEARCH FUNCTION
================================= */

function searchArticles(event) {

    // Stop page refresh
    event.preventDefault();

    // Get search text
    const searchText = searchInput.value
        .trim()
        .toLowerCase();

    // Check empty search
    if (searchText === "") {
        alert("Please enter an article name!");
        return;
    }

    // Find matching articles
    const results = articles.filter(article => {

        return (
            article.title.toLowerCase().includes(searchText) ||
            article.category.toLowerCase().includes(searchText) ||
            article.description.toLowerCase().includes(searchText)
        );

    });

    // Display results
    displayResults(results, searchText);
}


/* =================================
   4. DISPLAY SEARCH RESULTS
================================= */

function displayResults(results, searchText) {

    // Find main content
    const mainContent = document.querySelector(".main-content");

    // Remove old results
    const oldResults = document.getElementById("search-results");

    if (oldResults) {
        oldResults.remove();
    }

    // Create results section
    const resultsSection = document.createElement("section");

    resultsSection.id = "search-results";

    resultsSection.className = "information-section";

    // Results heading
    let html = `
        <h2>Search Results</h2>
        <p>Results for: <strong>${searchText}</strong></p>
    `;

    // Show matching articles
    if (results.length > 0) {

        results.forEach(article => {

            html += `
                <div class="search-result">
                    <h3>
                        <a href="#${article.section}">
                            ${article.title}
                        </a>
                    </h3>

                    <p>${article.description}</p>

                    <small>Category: ${article.category}</small>
                </div>
            `;

        });

    } else {

        html += `
            <p>No articles found.</p>
            <p>Try searching Science, History, Nature or Technology.</p>
        `;

    }

    // Add results to page
    resultsSection.innerHTML = html;

    // Insert after welcome section
    const welcomeSection = document.querySelector(".welcome-section");

    welcomeSection.insertAdjacentElement(
        "afterend",
        resultsSection
    );

    // Scroll to results
    resultsSection.scrollIntoView({
        behavior: "smooth"
    });

}


/* =================================
   5. CONNECT SEARCH FORM
================================= */

searchForm.addEventListener("submit", searchArticles);


/* =================================
   6. CONSOLE MESSAGE
================================= */

console.log("Knowledge World Search System Loaded!");
