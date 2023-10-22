const getRandomInt = (min, max) => {
  return Math.floor(Math.random() * (max - min + 1)) + min;
};

const getPokemonData = async (pokemonId) => {
  try {
    const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${pokemonId}`);
    const data = await response.json();
    return {
      name: data.name,
      number: data.id,
      type: data.types.map((type) => type.type.name).join(", "),
      experience: data.base_experience,
    };
  } catch (error) {
    console.error(`Error fetching Pokémon data: ${error}`);
    return null;
  }
};

const getRandomPokemonData = async (count) => {
  const randomPokemonData = [];
  const totalPokemonCount = 898; // Total number of Pokémon available in the PokeAPI
  const addedPokemonIds = new Set();

  while (randomPokemonData.length < count) {
    const randomPokemonId = getRandomInt(1, totalPokemonCount);
    if (!addedPokemonIds.has(randomPokemonId)) {
      const data = await getPokemonData(randomPokemonId);
      if (data) {
        randomPokemonData.push(data);
        addedPokemonIds.add(randomPokemonId);
      }
    }
  }

  return randomPokemonData;
};

const searchInput = document.getElementById("searchInput");
const pokemonContainer = document.getElementById("pokemonContainer");
let randomPokemonData = [];

searchInput.addEventListener("input", () => {
  const searchTerm = searchInput.value.toLowerCase();
  const filteredPokemons = randomPokemonData.filter((pokemon) =>
    pokemon.name.toLowerCase().includes(searchTerm)
  );
  renderPokemonCards(filteredPokemons);
});

const renderPokemonCards = (data) => {
  pokemonContainer.innerHTML = '';
  data.sort((a, b) => a.name.localeCompare(b.name));
  data.forEach((pokemon) => {
    const card = document.createElement("div");
    card.className = "col-md-4 mb-4";
    card.innerHTML = `
      <div class="card">
        <img src="https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${pokemon.number}.png" class="card-img-top" alt="${pokemon.name}">
        <div class="card-body">
          <h5 class="card-title">${pokemon.name}</h5>
          <p class="card-text">Type: ${pokemon.type}</p>
          <p class="card-text">Base Experience: ${pokemon.experience}</p>
        </div>
      </div>
    `;
    pokemonContainer.appendChild(card);
    card.addEventListener("click", () => {
      openLightbox(pokemon);
    });
  });
};

const getPokemonDetails = async (pokemonName) => {
  try {
    const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${pokemonName}`);
    if (response.ok) {
      const data = await response.json();
      return {
        specialAttack: data.stats.find((stat) => stat.stat.name === "special-attack").base_stat,
        hp: data.stats.find((stat) => stat.stat.name === "hp").base_stat,
        abilities: data.abilities.map((ability) => ability.ability.name).join(", "),
      };
    }
    console.error(`Error fetching Pokémon details: ${response.status}`);
    return null;
  } catch (error) {
    console.error(`Error fetching Pokémon details: ${error}`);
    return null;
  }
};

const openLightbox = async (pokemon) => {
  const lightbox = document.getElementById("lightbox");
  const lightboxContent = document.getElementById("lightboxContent");

  const moreData = await getPokemonDetails(pokemon.name);

  const card = document.createElement("div");
  card.className = "lightbox-card";
  card.innerHTML = `
    <img src="https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${pokemon.number}.png" class="card-img-top" alt="${pokemon.name}">
    <h3>${pokemon.name}</h3>
    <p>Type: ${pokemon.type}</p>
    <p>Base Experience: ${pokemon.experience}</p>
    <p>Special Attack: ${moreData.specialAttack}</p>
    <p>HP: ${moreData.hp}</p>
    <p>Abilities: ${moreData.abilities}</p>
  `;

  lightboxContent.innerHTML = "";
  lightboxContent.appendChild(card);
  lightbox.style.display = "flex";
};

const closeLightbox = () => {
  const lightbox = document.getElementById("lightbox");
  lightbox.style.display = "none";
};

const fetchAndRenderPokemonData = async () => {
  const numberOfPokemon = 150;
  randomPokemonData = await getRandomPokemonData(numberOfPokemon);
  renderPokemonCards(randomPokemonData);
};

window.addEventListener("load", () => {
  document.getElementById("lightbox").style.display = "none";
});

fetchAndRenderPokemonData();
