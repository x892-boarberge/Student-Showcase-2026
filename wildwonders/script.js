// 1. BACKGROUND CYCLING — different habitat landscapes every 15 seconds
const backgrounds = [
  'https://images.unsplash.com/photo-1516426122078-c23e76319801?w=1920&q=80',
  'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=1920&q=80',
  'https://images.unsplash.com/photo-1509316785289-025f5b846b35?w=1920&q=80',
  'https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=1920&q=80',
  'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1920&q=80'
];

let bgIndex = 0;
document.body.style.backgroundImage = `url('${backgrounds[0]}')`;

setInterval(() => {
  bgIndex = (bgIndex + 1) % backgrounds.length;
  document.body.style.backgroundImage = `url('${backgrounds[bgIndex]}')`;
}, 15000);

// 2. STATUS LABELS — colours for endangered tags
const statusLabels = {
  lc: 'Least Concern',
  nt: 'Near Threatened',
  vu: 'Vulnerable',
  en: 'Endangered',
  cr: 'Critically Endangered'
};

// 3. THE DATA — 25 animals across 5 habitats, with full facts
const habitatData = {
  ocean: {
    "Dolphin": {
      emoji: "🐬", weight: "150–300 kg", diet: "Carnivore (fish, squid)",
      venom: "None", attack: "Fast hunter, hunts in groups (pods)",
      status: "lc", fact: "Dolphins sleep with one eye open — half their brain rests while the other stays awake to watch for danger!"
    },
    "Octopus": {
      emoji: "🐙", weight: "1–50 kg", diet: "Carnivore (crabs, fish)",
      venom: "Some species — blue-ringed octopus is deadly", attack: "8 arms, sharp beak, ink cloud",
      status: "lc", fact: "Octopuses have THREE hearts and blue blood — and can taste with their arms!"
    },
    "Blue Whale": {
      emoji: "🐋", weight: "150,000 kg", diet: "Carnivore (krill)",
      venom: "None", attack: "None — filter feeder, no threat to humans",
      status: "en", fact: "A blue whale's heart is the size of a small car, and its call can be heard 1,600 km away!"
    },
    "Box Jellyfish": {
      emoji: "🎐", weight: "~2 kg", diet: "Carnivore (small fish)",
      venom: "YES — one of the most venomous on Earth", attack: "Stinging tentacles — deadly to swimmers",
      status: "lc", fact: "Box jellyfish have 24 eyes — no brain, but they can see and hunt with surprising accuracy!"
    },
    "Great White Shark": {
      emoji: "🦈", weight: "~1,100 kg", diet: "Carnivore (seals, fish)",
      venom: "None", attack: "Powerful bite, ambush from below",
      status: "vu", fact: "Great white sharks can smell a single drop of blood in an Olympic-sized swimming pool!"
    }
  },
  forest: {
    "Owl": {
      emoji: "🦉", weight: "1.5–4 kg", diet: "Carnivore (mice, insects)",
      venom: "None", attack: "Talons + silent flight",
      status: "lc", fact: "Owls can turn their heads 270° — almost a full circle — because their eyes can't move in their sockets!"
    },
    "Squirrel": {
      emoji: "🐿️", weight: "0.3–0.7 kg", diet: "Omnivore (nuts, seeds, bugs)",
      venom: "None", attack: "Sharp teeth & claws (small)",
      status: "lc", fact: "Squirrels plant thousands of trees every year by forgetting where they buried their acorns!"
    },
    "Brown Bear": {
      emoji: "🐻", weight: "300–600 kg", diet: "Omnivore (fish, berries, meat)",
      venom: "None", attack: "Massive claws, bite, weight crush",
      status: "lc", fact: "Bears can run at 55 km/h — faster than the fastest human on Earth!"
    },
    "Wolf": {
      emoji: "🐺", weight: "30–50 kg", diet: "Carnivore (deer, moose)",
      venom: "None", attack: "Pack hunting, strong bite",
      status: "lc", fact: "A wolf's howl can be heard up to 10 km away — and each wolf has a unique voice!"
    },
    "Jaguar": {
      emoji: "🐆", weight: "60–100 kg", diet: "Carnivore (deer, caiman)",
      venom: "None", attack: "Bites through skulls, ambush hunter",
      status: "nt", fact: "Jaguars have the strongest bite of any big cat — strong enough to crush a turtle shell!"
    }
  },
  desert: {
    "Camel": {
      emoji: "🐪", weight: "300–600 kg", diet: "Herbivore (thorny plants)",
      venom: "None", attack: "Powerful kick, bite",
      status: "lc", fact: "Camels store fat (not water!) in their humps — and can drink 100 litres in 10 minutes!"
    },
    "Fennec Fox": {
      emoji: "🦊", weight: "1–1.5 kg", diet: "Omnivore (insects, plants)",
      venom: "None", attack: "Sharp teeth (small)",
      status: "lc", fact: "Fennec foxes have huge ears that act like air conditioners — they cool the fox down!"
    },
    "Scorpion": {
      emoji: "🦂", weight: "~30–100 g", diet: "Carnivore (insects, spiders)",
      venom: "YES — venom tail stinger", attack: "Pincers + stinger with venom",
      status: "lc", fact: "Scorpions glow bright blue-green under UV light — scientists still don't know fully why!"
    },
    "Rattlesnake": {
      emoji: "🐍", weight: "0.5–2.5 kg", diet: "Carnivore (rodents, birds)",
      venom: "YES — hemotoxic venom", attack: "Fast strike + rattling warning",
      status: "lc", fact: "Rattlesnakes can strike from a distance of 2/3 of their body length in under 0.2 seconds!"
    },
    "Gila Monster": {
      emoji: "🦎", weight: "0.5–1.5 kg", diet: "Carnivore (eggs, small animals)",
      venom: "YES — one of few venomous lizards", attack: "Bite and hold + venom",
      status: "nt", fact: "Gila monsters store fat in their tails — and can go months between meals!"
    }
  },
  arctic: {
    "Polar Bear": {
      emoji: "🐻‍❄️", weight: "400–700 kg", diet: "Carnivore (seals)",
      venom: "None", attack: "Massive claws, bite, crushing weight",
      status: "vu", fact: "Polar bears have BLACK skin under their white fur — the dark skin absorbs sunlight and heat!"
    },
    "Emperor Penguin": {
      emoji: "🐧", weight: "30–40 kg", diet: "Carnivore (fish, squid)",
      venom: "None", attack: "Strong beak (defensive only)",
      status: "nt", fact: "Emperor penguins can dive 500 metres deep — deeper than the Burj Khalifa is tall!"
    },
    "Seal": {
      emoji: "🦭", weight: "100–300 kg", diet: "Carnivore (fish, squid)",
      venom: "None", attack: "Bite (defensive)",
      status: "lc", fact: "Seals can sleep underwater — they surface for air every 30 minutes without waking up!"
    },
    "Arctic Fox": {
      emoji: "🦊", weight: "3–9 kg", diet: "Omnivore (lemmings, berries)",
      venom: "None", attack: "Small bite",
      status: "lc", fact: "Arctic foxes change fur colour — pure white in winter, brown in summer — natural camouflage!"
    },
    "Narwhal": {
      emoji: "🐋", weight: "800–1,600 kg", diet: "Carnivore (fish, squid)",
      venom: "None", attack: "Tusk (rarely used to fight)",
      status: "lc", fact: "The narwhal's tusk is actually a tooth that can grow up to 3 metres long — and it has 10 MILLION nerve endings!"
    }
  },
  savanna: {
    "Lion": {
      emoji: "🦁", weight: "150–250 kg", diet: "Carnivore (zebra, buffalo)",
      venom: "None", attack: "Claws, bite, pride team hunts",
      status: "vu", fact: "A lion's roar can be heard 8 km away — that's the length of 80 football fields!"
    },
    "Giraffe": {
      emoji: "🦒", weight: "800–1,900 kg", diet: "Herbivore (leaves, acacia)",
      venom: "None", attack: "Devastating kick (can kill a lion)",
      status: "vu", fact: "Giraffes only sleep about 30 minutes a day — and they sleep standing up!"
    },
    "African Elephant": {
      emoji: "🐘", weight: "4,000–6,000 kg", diet: "Herbivore (grass, leaves)",
      venom: "None", attack: "Trunk, tusks, stomping charge",
      status: "en", fact: "Elephants can't jump — but they can smell water from 19 km away!"
    },
    "Cheetah": {
      emoji: "🐆", weight: "40–65 kg", diet: "Carnivore (gazelles)",
      venom: "None", attack: "Fast chase (110 km/h) + bite",
      status: "vu", fact: "Cheetahs can go from 0 to 100 km/h in 3 seconds — faster than most sports cars!"
    },
    "Rhino": {
      emoji: "🦏", weight: "800–2,300 kg", diet: "Herbivore (grass, shrubs)",
      venom: "None", attack: "Charging + horn, can reach 55 km/h",
      status: "cr", fact: "A rhino's horn is made of keratin — the same stuff as human hair and fingernails!"
    }
  }
};

// 4. PAGE ELEMENTS
const animalsDiv = document.getElementById('animals');
const factBox = document.getElementById('factBox');
const habitatBtns = document.querySelectorAll('.habitat-btn');
const randomBtn = document.getElementById('randomBtn');

// 5. RENDER ONE ANIMAL'S FULL FACT CARD
function showAnimalDetails(name, info) {
  factBox.innerHTML = `
    <h3>${info.emoji} ${name} <span class="endangered-tag status-${info.status}">${statusLabels[info.status]}</span></h3>
    <div class="fact-grid">
      <div class="fact-item"><strong>⚖️ Weight:</strong> ${info.weight}</div>
      <div class="fact-item"><strong>🍽️ Diet:</strong> ${info.diet}</div>
      <div class="fact-item"><strong>☠️ Venom:</strong> ${info.venom}</div>
      <div class="fact-item"><strong>⚔️ Attack:</strong> ${info.attack}</div>
    </div>
    <p class="fact-extra">💡 ${info.fact}</p>
  `;
}

// 6. WHEN A HABITAT IS CLICKED → SHOW ITS ANIMALS
habitatBtns.forEach(button => {
  button.addEventListener('click', () => {
    const habitat = button.dataset.habitat;
    const animals = habitatData[habitat];

    animalsDiv.innerHTML = '';
    factBox.innerHTML = '<p>👆 Pick an animal above to see its wild facts!</p>';

    Object.keys(animals).forEach(animalName => {
      const info = animals[animalName];
      const card = document.createElement('div');
      card.className = 'animal-card';
      card.innerHTML = `
        <span class="animal-emoji">${info.emoji}</span>
        <span class="animal-name">${animalName}</span>
      `;
      card.addEventListener('click', () => showAnimalDetails(animalName, info));
      animalsDiv.appendChild(card);
    });
  });
});

// 7. RANDOM ANIMAL BUTTON
randomBtn.addEventListener('click', () => {
  const habitats = Object.keys(habitatData);
  const randomHabitat = habitats[Math.floor(Math.random() * habitats.length)];
  const animals = habitatData[randomHabitat];
  const animalNames = Object.keys(animals);
  const randomName = animalNames[Math.floor(Math.random() * animalNames.length)];
  showAnimalDetails(randomName, animals[randomName]);
});