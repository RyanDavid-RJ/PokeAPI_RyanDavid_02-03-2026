const input = document.getElementById('pokemonInput');
const btn = document.getElementById('btnEnviar');
const pokeName = document.getElementById('pokemonName');
const pokeImage = document.getElementById('pokemonImage');
const attacksDiv = document.getElementById('attacks');
const attack1 = document.getElementById('attack1');
const attack2 = document.getElementById('attack2');


btn.addEventListener('click', fetchPokemon);



async function fetchPokemon() {
    // Pega o valor, converte para minúsculo (a API exige) e remove espaços
    let searchValue = input.value.toLowerCase().trim();
    
    if (!searchValue) return; // Se estiver vazio, não faz nada

    try {
        
        const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${searchValue}`);
        
        
        if (!response.ok) {
            throw new Error('Pokémon não encontrado!');
        }

        const data = await response.json();

        
        pokeName.classList.remove('hidden');
        pokeImage.classList.remove('hidden');
        attacksDiv.classList.remove('hidden');

        
        pokeName.innerHTML = `${data.name} #${data.id}`;

        
        const animatedSprite = data.sprites.versions['generation-v']['black-white'].animated.front_default;
        
        // Se houver sprite animado, usa ele. Se não (ex: pokémons mais novos), usa o estático.
        pokeImage.src = animatedSprite || data.sprites.front_default;

        
        attack1.innerText = data.abilities[0] ? data.abilities[0].ability.name.toUpperCase() : 'N/A';
        attack2.innerText = data.abilities[1] ? data.abilities[1].ability.name.toUpperCase() : 'N/A';

    } catch (error) {
        alert(error.message);
        // Esconde os elementos em caso de erro
        pokeName.classList.add('hidden');
        pokeImage.classList.add('hidden');
        attacksDiv.classList.add('hidden');
    }
}