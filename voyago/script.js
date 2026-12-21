// 1. BACKGROUND IMAGE CYCLING (every 30 seconds)
const backgrounds = [
  'https://picsum.photos/id/1015/1920/1080',
  'https://picsum.photos/id/1016/1920/1080',
  'https://picsum.photos/id/1018/1920/1080',
  'https://picsum.photos/id/1019/1920/1080'
];

let bgIndex = 0;
document.body.style.backgroundImage = `url('${backgrounds[0]}')`;

setInterval(() => {
  bgIndex = (bgIndex + 1) % backgrounds.length;
  document.body.style.backgroundImage = `url('${backgrounds[bgIndex]}')`;
}, 30000);

// 2. THE DATA: continents -> countries -> cities (with spots)
const travelData = {
  "africa": {
    "South Africa": [
      "Cape Town — Table Mountain, V&A Waterfront",
      "Johannesburg — Apartheid Museum, Gold Reef City",
      "Durban — uShaka Beach, Golden Mile"
    ],
    "Kenya": [
      "Nairobi — Nairobi National Park",
      "Mombasa — Diani Beach, Old Town"
    ],
    "Egypt": [
      "Cairo — Pyramids of Giza, Egyptian Museum",
      "Luxor — Valley of the Kings"
    ]
  },
  "europe": {
    "France": [
      "Paris — Eiffel Tower, Louvre, Notre-Dame",
      "Nice — French Riviera beaches",
      "Lyon — Old Town, food capital"
    ],
    "Italy": [
      "Rome — Colosseum, Trevi Fountain",
      "Venice — Grand Canal, St. Mark's Square",
      "Florence — Uffizi Gallery, Ponte Vecchio"
    ],
    "Spain": [
      "Barcelona — Sagrada Familia, Park Guell",
      "Madrid — Royal Palace, Prado Museum"
    ]
  },
  "asia": {
    "Japan": [
      "Tokyo — Shibuya, Senso-ji Temple",
      "Kyoto — Fushimi Inari, Golden Pavilion"
    ],
    "Thailand": [
      "Bangkok — Grand Palace, Wat Pho",
      "Phuket — beaches, old town"
    ],
    "India": [
      "Delhi — Red Fort, India Gate",
      "Mumbai — Marine Drive, Gateway of India"
    ]
  },
  "north-america": {
    "USA": [
      "New York — Times Square, Statue of Liberty",
      "Los Angeles — Hollywood, Santa Monica",
      "San Francisco — Golden Gate Bridge"
    ],
    "Canada": [
      "Toronto — CN Tower, Ripley's Aquarium",
      "Vancouver — Stanley Park, Granville Island"
    ],
    "Mexico": [
      "Mexico City — Zocalo, Frida Kahlo Museum",
      "Cancun — beaches, Mayan ruins"
    ]
  },
  "south-america": {
    "Brazil": [
      "Rio de Janeiro — Christ the Redeemer, Copacabana",
      "Sao Paulo — Ibirapuera Park, food scene"
    ],
    "Argentina": [
      "Buenos Aires — La Boca, Plaza de Mayo",
      "Mendoza — wine country"
    ],
    "Peru": [
      "Lima — historic center, beaches",
      "Cusco — gateway to Machu Picchu"
    ]
  },
  "oceania": {
    "Australia": [
      "Sydney — Opera House, Bondi Beach",
      "Melbourne — laneways, coffee culture"
    ],
    "New Zealand": [
      "Auckland — Sky Tower, harbour",
      "Queenstown — adventure capital"
    ]
  }
};

// 3. CLICK A CONTINENT -> SHOW ITS COUNTRIES
const continentBtns = document.querySelectorAll('.continent-btn');
const countriesDiv = document.getElementById('countries');
const citiesDiv = document.getElementById('cities');

continentBtns.forEach(button => {
  button.addEventListener('click', () => {
    const continent = button.dataset.continent;
    const countries = Object.keys(travelData[continent]);

    citiesDiv.innerHTML = '';
    countriesDiv.innerHTML = '';

    countries.forEach(country => {
      const btn = document.createElement('button');
      btn.className = 'country-btn';
      btn.textContent = country;
      btn.addEventListener('click', () => showCities(continent, country));
      countriesDiv.appendChild(btn);
    });
  });
});

// 4. CLICK A COUNTRY -> SHOW ITS CITIES
function showCities(continent, country) {
  const cities = travelData[continent][country];
  citiesDiv.innerHTML = '';

  cities.forEach(cityText => {
    const parts = cityText.split(' — ');
    const card = document.createElement('div');
    card.className = 'city-card';
    card.innerHTML = `<h3>${parts[0]}</h3><p>${parts[1]}</p>`;
    citiesDiv.appendChild(card);
  });
}