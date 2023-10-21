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
    card.className = "col-md-4";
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
  });
};

const fetchAndRenderPokemonData = async () => {
  const numberOfPokemon = 150;
  randomPokemonData = await getRandomPokemonData(numberOfPokemon);
  renderPokemonCards(randomPokemonData);
};

fetchAndRenderPokemonData();
