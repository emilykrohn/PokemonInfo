const form = document.querySelector('form')
const button = document.querySelector('button')
const input = document.getElementById('pokemon')

form.addEventListener('submit', function (e) {
    e.preventDefault();

    const cachedData = localStorage.getItem(input.value);
    const cachedSpeciesData = localStorage.getItem(input.value + "Species");
    if (cachedData && cachedSpeciesData) {
        const parsedSpecies = JSON.parse(cachedSpeciesData);
        const parsedData = JSON.parse(cachedData);
        console.log("cached");
        displayPokemonInfo(parsedSpecies);
        displayPokemonImage(parsedData);
    } else {
        console.log(input.value);
        
        fetch("https://pokeapi.co/api/v2/pokemon-species/" + input.value)
            .then(response => {
                if (!response.ok) {
                    throw new Error("Count not fetch resource");
                }
                return response.json();
            })
            .then(data => {
                console.log(data);
                localStorage.setItem(input.value + "Species", JSON.stringify(data));
                displayPokemonInfo(data);        
            })
            .catch(error => console.error('Error fetching pokemon data: ', error));
        
        fetch("https://pokeapi.co/api/v2/pokemon/" + input.value)
            .then(response => {
                if (!response.ok) {
                    throw new Error("Count not fetch resource");
                }
                return response.json();
            })
            .then(data => {
                console.log("Fetched");
                console.log(data);
                localStorage.setItem(input.value, JSON.stringify(data))
                displayPokemonImage(data);
            })
            .catch(error => console.error('Error fetching pokemon data: ', error));
    }
});

function displayPokemonInfo(data) {
    const pokemonDiv = document.getElementById('pokemon-info');
    pokemonDiv.innerHTML = '';
    const pokemonElement = document.createElement('div');
    pokemonElement.innerHTML = `
        <h2>${data.name}</h2>
        <p>${data.flavor_text_entries[0].flavor_text}</p>
    `;
    pokemonDiv.appendChild(pokemonElement);
}

function displayPokemonImage(data) {
    const pokemonDiv = document.getElementById('pokemon-info');
    const pokemonImageElement = document.createElement('div');
    pokemonImageElement.innerHTML = `
        <img src="${data.sprites.front_default}" />
    `;
    pokemonDiv.appendChild(pokemonImageElement);
}