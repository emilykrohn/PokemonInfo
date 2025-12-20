const form = document.querySelector('form')
const button = document.querySelector('button')
const input = document.getElementById('pokemon')

form.addEventListener('submit', function (e) {
    e.preventDefault();

    console.log(input.value);
    fetch("http://pokeapi.co/api/v2/pokemon/" + input.value)
        .then(response => {
            if (!response.ok) {
                throw new Error("Count not fetch resource");
            }
            return response.json();
        })
        .then(data => {
            console.log(data);
        })
        .catch(error => console.error('Error fetching pokemon data: ', error));
});