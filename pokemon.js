const form = document.querySelector('form')
const button = document.querySelector('button')
const input = document.getElementById('pokemon')
let pokemonCache = localStorage.getItem('pokemon') ? JSON.parse(localStorage.getItem('pokemon')) : []

localStorage.setItem('pokemon', JSON.stringify(pokemonCache))
const data = JSON.parse(localStorage.getItem('pokemon'))

form.addEventListener('submit', function (e) {
    e.preventDefault();

    const cachedData = localStorage.getItem(input.value);
    console.log(cachedData);
    if (cachedData) {
        const parsed = JSON.parse(cachedData);
        console.log("cached");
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
                localStorage.setItem(input.value, JSON.stringify(pokemonCache))
            })
            .catch(error => console.error('Error fetching pokemon data: ', error));
    }
});