const form = document.querySelector('form')
const button = document.querySelector('button')
const input = document.getElementById('pokemon')
let pokemonCache = localStorage.getItem('pokemon') ? JSON.parse(localStorage.getItem('pokemon')) : []

localStorage.setItem('pokemon', JSON.stringify(pokemonCache))
const data = JSON.parse(localStorage.getItem('pokemon'))

form.addEventListener('submit', function (e) {
    e.preventDefault();

    const cachedData = localStorage.getItem(input.value);
    if (cachedData) {
        const parsed = JSON.parse(cachedData);
        console.log(parsed);
        console.log("cached");
        displayPokemonInfo(parsed);
    } else {
        console.log(input.value);
        fetch("http://pokeapi.co/api/v2/pokemon/" + input.value)
            .then(response => {
                if (!response.ok) {
                    throw new Error("Count not fetch resource");
                }
                return response.json();
            })
            .then(data => {
                console.log("Fetched");
                console.log(data);
                pokemonCache.push(input.value)
                localStorage.setItem(input.value, JSON.stringify(data))
                displayPokemonInfo(data);
            })
            .catch(error => console.error('Error fetching pokemon data: ', error));
    }
});

function displayPokemonInfo(data) {
    const pokemonDiv = document.getElementById('pokemon-info');
    pokemonDiv.innerHTML = '';
    const pokemonElement = document.createElement('div');
    pokemonElement.innerHTML = `
        <h2>${data.species.name}</h2>
        <img src="${data.sprites.front_default}" />
    `;
    pokemonDiv.appendChild(pokemonElement);
}