const contenedor = document.getElementById('contenedor');

async function obtenerPokemon() {
  try {
  
    const respuesta = await fetch('https://pokeapi.co/api/v2/pokemon?limit=20');
    
    if (!respuesta.ok) {
      throw new Error('Error al traer los datos');
    }
    
    const datos = await respuesta.json();
    
   
    const promesas = datos.results.map(async (pokemon) => {
      const res = await fetch(pokemon.url);
      return await res.json();
    });
        
    const pokemons = await Promise.all(promesas);

    mostrarPokemon(pokemons);
    
  } catch (error) {
    console.error('Error:', error);
    contenedor.innerHTML = '<p>No se pudieron cargar los Pokémon 😢</p>';
  }
}

function mostrarPokemon(lista) {
  contenedor.innerHTML = '';
  
  lista.forEach(pokemon => {
    const card = document.createElement('div');
    card.classList.add('card');
    
    card.innerHTML = `
      <img src="${pokemon.sprites.front_default}" alt="${pokemon.name}">
      <h3>${pokemon.name}</h3>
    `;
    
    contenedor.appendChild(card);
  });
}


obtenerPokemon();