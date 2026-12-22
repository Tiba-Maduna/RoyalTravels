
/* =========================================
   ROYAL TRAVELS
   DESTINATION DATA AND INTERACTIONS
========================================= */

/* =========================================
   DESTINATION DATA
========================================= */

const cities = [

    {
        name: "Durban",
        country: "South Africa",
        continent: "Africa",
        latitude: -29.8587,
        longitude: 31.0218,
        hemisphere: "Southern Hemisphere",
        description: "Discover golden beaches, warm weather and the vibrant coastal culture of KwaZulu-Natal.",
        image: "https://images.unsplash.com/photo-1518837695005-2083093ee35b?auto=format&fit=crop&w=1000&q=85",

        attractions: [
            {
                name: "uShaka Marine World",
                category: "Entertainment",
                description: "Explore one of Durban's best-known marine and entertainment attractions.",
                image: "https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&w=900&q=85"
            },
            {
                name: "Umhlanga Rocks",
                category: "Coastal Escape",
                description: "Enjoy a beautiful coastline, beachfront views and a lively seaside atmosphere.",
                image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=900&q=85"
            },
            {
                name: "Durban Golden Mile",
                category: "Beachfront",
                description: "Discover Durban's famous beachfront promenade and ocean views.",
                image: "https://images.unsplash.com/photo-1473116763249-2faaef81ccda?auto=format&fit=crop&w=900&q=85"
            },
            {
                name: "Moses Mabhida Stadium",
                category: "Architecture",
                description: "Visit an iconic stadium known for its impressive arch and city views.",
                image: "https://images.unsplash.com/photo-1522778119026-d647f0596c20?auto=format&fit=crop&w=900&q=85"
            },
            {
                name: "Durban Botanic Gardens",
                category: "Nature",
                description: "Explore peaceful gardens and beautiful botanical collections.",
                image: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&w=900&q=85"
            }
        ]
    },

    {
        name: "Cape Town",
        country: "South Africa",
        continent: "Africa",
        latitude: -33.9249,
        longitude: 18.4241,
        hemisphere: "Southern Hemisphere",
        description: "Experience dramatic mountain scenery, beautiful beaches and a world-famous coastline.",
        image: "https://images.unsplash.com/photo-1580060839134-75a5edca2e99?auto=format&fit=crop&w=1000&q=85",

        attractions: [
            {
                name: "Table Mountain",
                category: "Nature",
                description: "Take in spectacular views from one of South Africa's most recognised landmarks.",
                image: "https://images.unsplash.com/photo-1576485375217-d6a95e34d043?auto=format&fit=crop&w=900&q=85"
            },
            {
                name: "V&A Waterfront",
                category: "Shopping and Dining",
                description: "Explore a popular harbour destination filled with restaurants, shops and attractions.",
                image: "https://images.unsplash.com/photo-1580060839134-75a5edca2e99?auto=format&fit=crop&w=900&q=85"
            },
            {
                name: "Robben Island",
                category: "History",
                description: "Discover an important historical site connected to South Africa's past.",
                image: "https://images.unsplash.com/photo-1510414842594-a61c69b5ae57?auto=format&fit=crop&w=900&q=85"
            },
            {
                name: "Boulders Beach",
                category: "Wildlife",
                description: "Visit a beautiful coastal area famous for its African penguin colony.",
                image: "https://images.unsplash.com/photo-1551986782-d0169b3f8fa7?auto=format&fit=crop&w=900&q=85"
            },
            {
                name: "Cape Point",
                category: "Scenery",
                description: "Experience dramatic cliffs, ocean scenery and beautiful natural landscapes.",
                image: "https://images.unsplash.com/photo-1473116763249-2faaef81ccda?auto=format&fit=crop&w=900&q=85"
            }
        ]
    },

    {
        name: "New York",
        country: "United States",
        continent: "North America",
        latitude: 40.7128,
        longitude: -74.0060,
        hemisphere: "Northern Hemisphere",
        description: "Discover an energetic city filled with iconic architecture, culture, entertainment and unforgettable cityscapes.",
        image: "https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?auto=format&fit=crop&w=1000&q=85",

        attractions: [
            {
                name: "Statue of Liberty",
                category: "Landmark",
                description: "Visit one of the world's most recognised monuments and symbols of New York.",
                image: "https://images.unsplash.com/photo-1534430480872-3498386e7856?auto=format&fit=crop&w=900&q=85"
            },
            {
                name: "Central Park",
                category: "Nature",
                description: "Escape the busy streets and explore one of the world's most famous urban parks.",
                image: "https://images.unsplash.com/photo-1519501025264-65ba15a82390?auto=format&fit=crop&w=900&q=85"
            },
            {
                name: "Times Square",
                category: "Entertainment",
                description: "Experience the bright lights, giant screens and lively atmosphere of Manhattan.",
                image: "https://images.unsplash.com/photo-1538970272646-f61fabb3a8a2?auto=format&fit=crop&w=900&q=85"
            },
            {
                name: "Empire State Building",
                category: "Architecture",
                description: "See the famous skyscraper and enjoy impressive views across the city.",
                image: "https://images.unsplash.com/photo-1485871981521-5b1fd3805eee?auto=format&fit=crop&w=900&q=85"
            },
            {
                name: "Brooklyn Bridge",
                category: "Landmark",
                description: "Walk across an iconic bridge connecting Manhattan and Brooklyn.",
                image: "https://images.unsplash.com/photo-1518391846015-55a9cc003b25?auto=format&fit=crop&w=900&q=85"
            }
        ]
    },

    {
        name: "Los Angeles",
        country: "United States",
        continent: "North America",
        latitude: 34.0522,
        longitude: -118.2437,
        hemisphere: "Northern Hemisphere",
        description: "Explore a city known for its entertainment industry, coastal lifestyle and iconic California scenery.",
        image: "https://images.unsplash.com/photo-1534190760961-74e8c1c5c3da?auto=format&fit=crop&w=1000&q=85",

        attractions: [
            {
                name: "Hollywood Sign",
                category: "Landmark",
                description: "See the famous hillside sign overlooking Los Angeles.",
                image: "https://images.unsplash.com/photo-1515896769750-31548aa180ed?auto=format&fit=crop&w=900&q=85"
            },
            {
                name: "Santa Monica Pier",
                category: "Entertainment",
                description: "Enjoy ocean views, seaside attractions and the famous pier.",
                image: "https://images.unsplash.com/photo-1506157786151-b8491531f063?auto=format&fit=crop&w=900&q=85"
            },
            {
                name: "Griffith Observatory",
                category: "Science and Scenery",
                description: "Discover astronomy exhibits and beautiful views of the Los Angeles skyline.",
                image: "https://images.unsplash.com/photo-1515896769750-31548aa180ed?auto=format&fit=crop&w=900&q=85"
            },
            {
                name: "Universal Studios Hollywood",
                category: "Entertainment",
                description: "Explore a world-famous film and television-themed attraction.",
                image: "https://images.unsplash.com/photo-1597466599360-3b9775841aec?auto=format&fit=crop&w=900&q=85"
            },
            {
                name: "Venice Beach",
                category: "Coastal Escape",
                description: "Experience a lively beachfront neighbourhood with a distinctive atmosphere.",
                image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=900&q=85"
            }
        ]
    },

    {
        name: "London",
        country: "United Kingdom",
        continent: "Europe",
        latitude: 51.5072,
        longitude: -0.1276,
        hemisphere: "Northern Hemisphere",
        description: "Discover historic landmarks, royal heritage, beautiful parks and a thriving cultural scene.",
        image: "https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?auto=format&fit=crop&w=1000&q=85",

        attractions: [
            {
                name: "Big Ben",
                category: "Landmark",
                description: "See the iconic clock tower overlooking the River Thames.",
                image: "https://images.unsplash.com/photo-1505761671935-60b3a7427bad?auto=format&fit=crop&w=900&q=85"
            },
            {
                name: "Tower Bridge",
                category: "Architecture",
                description: "Explore one of London's most recognisable bridges.",
                image: "https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?auto=format&fit=crop&w=900&q=85"
            },
            {
                name: "Buckingham Palace",
                category: "Royal Heritage",
                description: "Discover the official London residence of the British monarch.",
                image: "https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=900&q=85"
            },
            {
                name: "London Eye",
                category: "City Views",
                description: "Enjoy panoramic views across the British capital.",
                image: "https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?auto=format&fit=crop&w=900&q=85"
            },
            {
                name: "Hyde Park",
                category: "Nature",
                description: "Relax in one of London's most famous green spaces.",
                image: "https://images.unsplash.com/photo-1519331379826-f10be5486c6f?auto=format&fit=crop&w=900&q=85"
            }
        ]
    },

    {
        name: "Tokyo",
        country: "Japan",
        continent: "Asia",
        latitude: 35.6762,
        longitude: 139.6503,
        hemisphere: "Northern Hemisphere",
        description: "Experience a fascinating blend of modern architecture, traditional culture, food and technology.",
        image: "https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?auto=format&fit=crop&w=1000&q=85",

        attractions: [
            {
                name: "Tokyo Skytree",
                category: "Architecture",
                description: "Visit an impressive observation tower with spectacular city views.",
                image: "https://images.unsplash.com/photo-1536098561742-ca998e48cbcc?auto=format&fit=crop&w=900&q=85"
            },
            {
                name: "Shibuya Crossing",
                category: "City Life",
                description: "Experience one of the world's busiest and most recognisable pedestrian crossings.",
                image: "https://images.unsplash.com/photo-1542051841857-5f90071e7989?auto=format&fit=crop&w=900&q=85"
            },
            {
                name: "Senso-ji Temple",
                category: "Culture",
                description: "Explore Tokyo's historic Buddhist temple in the Asakusa district.",
                image: "https://images.unsplash.com/photo-1570527140771-020891229bb4?auto=format&fit=crop&w=900&q=85"
            },
            {
                name: "Meiji Jingu",
                category: "Heritage",
                description: "Discover a peaceful Shinto shrine surrounded by woodland.",
                image: "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=900&q=85"
            },
            {
                name: "Tokyo Tower",
                category: "Landmark",
                description: "See one of Tokyo's best-known landmarks and enjoy its city views.",
                image: "https://images.unsplash.com/photo-1513407030348-c983a97b98d8?auto=format&fit=crop&w=900&q=85"
            }
        ]
    },

    {
        name: "Paris",
        country: "France",
        continent: "Europe",
        latitude: 48.8566,
        longitude: 2.3522,
        hemisphere: "Northern Hemisphere",
        description: "Discover elegant architecture, world-famous museums, charming streets and French culture.",
        image: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=1000&q=85",

        attractions: [
            {
                name: "Eiffel Tower",
                category: "Landmark",
                description: "Visit the world-famous tower and enjoy beautiful views of Paris.",
                image: "https://images.unsplash.com/photo-1511739001486-6bfe10ce785f?auto=format&fit=crop&w=900&q=85"
            },
            {
                name: "Louvre Museum",
                category: "Art and Culture",
                description: "Explore one of the world's largest and most famous art museums.",
                image: "https://images.unsplash.com/photo-1499856871958-5b9627545d1a?auto=format&fit=crop&w=900&q=85"
            },
            {
                name: "Arc de Triomphe",
                category: "Architecture",
                description: "Discover a monumental arch at the centre of Place Charles de Gaulle.",
                image: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=900&q=85"
            },
            {
                name: "Notre-Dame Cathedral",
                category: "Heritage",
                description: "Explore a celebrated example of French Gothic architecture.",
                image: "https://images.unsplash.com/photo-1549144511-f099e773c147?auto=format&fit=crop&w=900&q=85"
            },
            {
                name: "Palace of Versailles",
                category: "Royal Heritage",
                description: "Discover the grand palace and its famous gardens outside Paris.",
                image: "https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=900&q=85"
            }
        ]
    }

];

/* =========================================
   ELEMENT REFERENCES
========================================= */

const cityGrid = document.getElementById("cityGrid");
const citySearch = document.getElementById("citySearch");
const filterButtons = document.getElementById("filterButtons");
const emptyMessage = document.getElementById("emptyMessage");

const selectedCityTitle = document.getElementById("selectedCityTitle");
const selectedCityDescription = document.getElementById("selectedCityDescription");
const selectedCityImage = document.getElementById("selectedCityImage");
const selectedCityCountry = document.getElementById("selectedCityCountry");
const selectedCityName = document.getElementById("selectedCityName");
const selectedCityInfo = document.getElementById("selectedCityInfo");

const cityGlobe = document.getElementById("cityGlobe");
const cityCoordinates = document.getElementById("cityCoordinates");

const attractionsGrid = document.getElementById("attractionsGrid");
const attractionCount = document.getElementById("attractionCount");

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

/* =========================================
   STATE
========================================= */

let activeFilter = "All";
let activeCity = "Durban";
let globeCounter = 0;

/* =========================================
   GLOBE GENERATOR
========================================= */

function createGlobe(latitude, longitude, size = 180) {

    const center = size / 2;
    const radius = size * 0.40;

    const x = center + (longitude / 180) * radius;
    const y = center - (latitude / 90) * radius;

    const markerX = Math.max(
        center - radius,
        Math.min(center + radius, x)
    );

    const markerY = Math.max(
        center - radius,
        Math.min(center + radius, y)
    );

    const gradientId = `globeGradient${++globeCounter}`;

    return `
        <svg
            viewBox="0 0 ${size} ${size}"
            width="${size}"
            height="${size}"
            xmlns="http://www.w3.org/2000/svg"
            role="img"
            aria-label="Globe showing destination location"
        >

            <defs>
                <radialGradient id="${gradientId}">
                    <stop offset="0%" stop-color="#397b78"/>
                    <stop offset="100%" stop-color="#103b3d"/>
                </radialGradient>
            </defs>

            <circle
                cx="${center}"
                cy="${center}"
                r="${radius}"
                fill="url(#${gradientId})"
                stroke="#d9c7a3"
                stroke-width="1.5"
            />

            <ellipse
                cx="${center}"
                cy="${center}"
                rx="${radius * 0.48}"
                ry="${radius}"
                fill="none"
                stroke="rgba(230,200,158,0.5)"
                stroke-width="1"
            />

            <ellipse
                cx="${center}"
                cy="${center}"
                rx="${radius * 0.85}"
                ry="${radius}"
                fill="none"
                stroke="rgba(230,200,158,0.35)"
                stroke-width="1"
            />

            <ellipse
                cx="${center}"
                cy="${center}"
                rx="${radius}"
                ry="${radius * 0.35}"
                fill="none"
                stroke="rgba(230,200,158,0.45)"
                stroke-width="1"
            />

            <ellipse
                cx="${center}"
                cy="${center}"
                rx="${radius}"
                ry="${radius * 0.7}"
                fill="none"
                stroke="rgba(230,200,158,0.3)"
                stroke-width="1"
            />

            <line
                x1="${center - radius}"
                y1="${center}"
                x2="${center + radius}"
                y2="${center}"
                stroke="rgba(230,200,158,0.3)"
                stroke-width="1"
            />

            <line
                x1="${center}"
                y1="${center - radius}"
                x2="${center}"
                y2="${center + radius}"
                stroke="rgba(230,200,158,0.3)"
                stroke-width="1"
            />

            <circle
                cx="${markerX}"
                cy="${markerY}"
                r="${size * 0.055}"
                fill="#e6c89e"
                stroke="#ffffff"
                stroke-width="2"
            />

            <circle
                cx="${markerX}"
                cy="${markerY}"
                r="${size * 0.09}"
                fill="none"
                stroke="#e6c89e"
                stroke-width="1"
                opacity="0.6"
            />

        </svg>
    `;
}

/* =========================================
   CITY CARD GENERATOR
========================================= */

function createCityCard(city, index) {

    const isSelected = activeCity === city.name;

    return `
        <article
            class="city-card ${isSelected ? "selected" : ""}"
            data-city="${city.name}"
            role="button"
            tabindex="0"
            aria-label="Explore ${city.name}, ${city.country}"
            aria-pressed="${isSelected}"
        >

            <div class="city-image-wrapper">

                <img
                    class="city-image"
                    src="${city.image}"
                    alt="${city.name}, ${city.country}"
                    loading="lazy"
                >

                <span class="city-number">
                    ${String(index + 1).padStart(2, "0")}
                </span>

            </div>

            <div class="city-card-content">

                <div class="city-topline">

                    <span class="city-country">
                        ${city.country}
                    </span>

                    <div class="city-globe">
                        ${createGlobe(city.latitude, city.longitude, 66)}
                    </div>

                </div>

                <h3>${city.name}</h3>

                <p class="city-description">
                    ${city.description}
                </p>

                <div class="city-card-bottom">

                    <span class="attraction-count">
                        ${city.attractions.length} attractions
                    </span>

                    <span class="explore-link">
                        Explore destination →
                    </span>

                </div>

            </div>

        </article>
    `;
}

/* =========================================
   RENDER CITY CARDS
========================================= */

function renderCities() {

    if (!cityGrid) return;

    const searchTerm = citySearch
        ? citySearch.value.trim().toLowerCase()
        : "";

    const filteredCities = cities.filter(city => {

        const matchesFilter =
            activeFilter === "All" ||
            city.continent === activeFilter;

        const searchableText = [
            city.name,
            city.country,
            city.continent,
            city.description
        ].join(" ").toLowerCase();

        const matchesSearch =
            searchableText.includes(searchTerm);

        return matchesFilter && matchesSearch;

    });

    cityGrid.innerHTML = filteredCities
        .map(city => createCityCard(city, cities.indexOf(city)))
        .join("");

    if (emptyMessage) {
        emptyMessage.hidden = filteredCities.length !== 0;
    }

}

/* =========================================
   SELECT A CITY
========================================= */

function selectCity(cityName) {

    const city = cities.find(item => item.name === cityName);

    if (!city) return;

    activeCity = city.name;

    if (selectedCityTitle) {
        selectedCityTitle.textContent = `Explore ${city.name}.`;
    }

    if (selectedCityDescription) {
        selectedCityDescription.textContent =
            `Discover the highlights and attractions of ${city.name}, ${city.country}.`;
    }

    if (selectedCityImage) {
        selectedCityImage.src = city.image;
        selectedCityImage.alt = `${city.name}, ${city.country}`;
    }

    if (selectedCityCountry) {
        selectedCityCountry.textContent =
            `${city.country} · ${city.continent}`;
    }

    if (selectedCityName) {
        selectedCityName.textContent = city.name;
    }

    if (selectedCityInfo) {
        selectedCityInfo.textContent =
            `${city.name} is located in ${city.continent}. It lies in the ${city.hemisphere}.`;
    }

    if (cityGlobe) {
        cityGlobe.innerHTML = createGlobe(
            city.latitude,
            city.longitude,
            180
        );
    }

    if (cityCoordinates) {
        cityCoordinates.innerHTML = `
            <span>LATITUDE: ${city.latitude.toFixed(4)}°</span>
            <span>LONGITUDE: ${city.longitude.toFixed(4)}°</span>
        `;
    }

    renderAttractions(city);
    renderCities();

}

/* =========================================
   ATTRACTION CARDS
========================================= */

function renderAttractions(city) {

    if (!attractionsGrid) return;

    attractionsGrid.innerHTML = city.attractions.map(
        (attraction, index) => {

            return `
                <article class="attraction-card">

                    <div class="attraction-image-wrapper">

                        <img
                            class="attraction-image"
                            src="${attraction.image}"
                            alt="${attraction.name}"
                            loading="lazy"
                        >

                        <span class="attraction-number">
                            ${String(index + 1).padStart(2, "0")}
                        </span>

                    </div>

                    <div class="attraction-content">

                        <span class="attraction-category">
                            ${attraction.category}
                        </span>

                        <h4>${attraction.name}</h4>

                        <p>${attraction.description}</p>

                    </div>

                </article>
            `;

        }
    ).join("");

    if (attractionCount) {
        attractionCount.textContent =
            `${city.attractions.length} ATTRACTIONS`;
    }

}

/* =========================================
   CITY CARD CLICK EVENTS
========================================= */

if (cityGrid) {

    cityGrid.addEventListener("click", function(event) {

        const card = event.target.closest(".city-card");

        if (!card) return;

        selectCity(card.dataset.city);

    });

    cityGrid.addEventListener("keydown", function(event) {

        if (event.key !== "Enter" && event.key !== " ") return;

        const card = event.target.closest(".city-card");

        if (!card) return;

        event.preventDefault();

        selectCity(card.dataset.city);

    });

}

/* =========================================
   SEARCH
========================================= */

if (citySearch) {

    citySearch.addEventListener("input", renderCities);

}

/* =========================================
   CONTINENT FILTERS
========================================= */

if (filterButtons) {

    filterButtons.addEventListener("click", function(event) {

        const button = event.target.closest(".filter-button");

        if (!button) return;

        activeFilter = button.dataset.filter;

        filterButtons
            .querySelectorAll(".filter-button")
            .forEach(item => item.classList.remove("active"));

        button.classList.add("active");

        renderCities();

    });

}

/* =========================================
   MOBILE NAVIGATION
========================================= */

if (menuToggle && navLinks) {

    menuToggle.addEventListener("click", function() {

        const isOpen = navLinks.classList.toggle("open");

        menuToggle.setAttribute(
            "aria-expanded",
            String(isOpen)
        );

    });

    navLinks.querySelectorAll("a").forEach(link => {

        link.addEventListener("click", function() {

            navLinks.classList.remove("open");

            menuToggle.setAttribute("aria-expanded", "false");

        });

    });

}

/* =========================================
   IMAGE FALLBACK
========================================= */

document.addEventListener("error", function(event) {

    if (event.target.tagName !== "IMG") return;

    if (event.target.dataset.fallbackApplied) return;

    event.target.dataset.fallbackApplied = "true";

    event.target.src =
        "https://placehold.co/900x600/eae2d4/164e50?text=Royal+Travels";

}, true);

/* =========================================
   INITIALISE WEBSITE
========================================= */

function initialiseRoyalTravels() {

    renderCities();

    selectCity("Durban");

}

initialiseRoyalTravels();