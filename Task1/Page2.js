const pokemonList=document.getElementById('pokemon-list');
const popupContainer=document.getElementById('popup-container');
const search=document.getElementById('search');
const apiLoader=document.getElementById('api-loader');
const pokeSearch=document.getElementById('poke-input');
const pokeNotExist=document.getElementById('poke-not-exist');
let allPokemon=[];
let filteredPokemon=[];

//Show The Loader waiting the Response From Api
const showLoading=()=>{
    apiLoader.style.display="flex";
}

//Hide The Loader Once The Response Come
const hideLoading=()=>{
    apiLoader.style.display="none";
}

//Get The Pokemons From Api
const fetchPokemon=()=>{
    showLoading();
    const maxPokemon=1010;
    const duplicateId=new Set();
    const promises=[];
    while (duplicateId.size < 150){
        const idRandom=Math.floor(Math.random()*maxPokemon)+1;
        if(!duplicateId.has(idRandom)) {
            duplicateId.add(idRandom);
            const url = `https://pokeapi.co/api/v2/pokemon/${idRandom}`;

            promises.push(fetch(url)
                .then((response) => {
                    if (!response.ok) {
                        throw new Error(`Fail in get pokemon list! status: ${response.status}`);
                    }
                    return response.json()
                }));
        }
    }

    Promise.allSettled(promises).then(results=>{
       allPokemon=results.filter(r=>r.status==="fulfilled").map((data)=>({
                id: data.value.id,
                name:data.value.name,
                image:data.value.sprites['front_default'],
                baseExperience:data.value.base_experience,
                type:data.value.types.map((tybe)=>
                tybe.type.name),
                hp:data.value.stats[0].base_stat,
                attack:data.value.stats[1].base_stat,
                defence:data.value.stats[2].base_stat,
                specialAttack:data.value.stats[3].base_stat,
                specialDefence:data.value.stats[4].base_stat,
                speed:data.value.stats[5].base_stat
        }));

        sortAlphabeticallyPokemon(allPokemon);
        displayPokemon(allPokemon);
        hideLoading();
    })
}
//Sort The all pokemon alphabetically
const sortAlphabeticallyPokemon=(allPokemon)=>{
    allPokemon.sort((a,b)=>a.name.toLowerCase().localeCompare(b.name.toLowerCase()));
}
//Sort Strength Pokemon
const sortStrength=(allPokemon)=>{
    return allPokemon.sort((a,b)=>b.baseExperience-a.baseExperience);
}
// Show the Pokemon on page
const displayPokemon=(pokemon)=>{

    pokemonList.innerHTML=pokemon.map(onePokemon => `
    <li class="card" style="margin-top: 5px;" onclick="selectPokemon(${onePokemon.id})">
        <img class="pokemon-img" src="${onePokemon.image}" alt='err'/>
        <h3 class="pok-name">${onePokemon.name}</h3>
        <p class="poke-id">#${onePokemon.id}</p>
        <p class="poke-id">base exp:${onePokemon.baseExperience}</p>
       
        <ul>
            ${onePokemon.type[0]?`<li>${onePokemon.type[0]}</li>`:""}
            ${onePokemon.type[1]?`<li>${onePokemon.type[1]}</li>`:""}
        </ul>
    
`
    )
        .join("");

}
fetchPokemon();

// Filter The Pokemon when searching
const filterPokemon=(value)=>{
   const filteredPokemon=allPokemon.filter(onePokemon=>onePokemon.name.toLowerCase().includes(value.toLowerCase()));
   if(filteredPokemon.length !== 0){
       displayPokemon(filteredPokemon);
       pokeNotExist.innerText="";
   }else{
       displayPokemon(filteredPokemon);
       pokeNotExist.innerText="The Pokemon does not exist.......";
   }

}
// Filter The pokemon from strengths to weakness
const filterStrengthBtn=()=>{
   filteredPokemon= sortStrength(allPokemon);
    displayPokemon(allPokemon);
}
// Reset The Pokemon filtered alphabetically
const resetBtn=()=>{
    filteredPokemon= sortStrength(allPokemon);
    sortAlphabeticallyPokemon(filteredPokemon);
    displayPokemon(filteredPokemon);
}

pokeSearch.addEventListener('input',(event)=>{
    const value=pokeSearch.value.toLowerCase().trim();
    filterPokemon(value);
})
// Search a specific Pokemon
const searchPokemon=(id)=> {
    return allPokemon.find(pokemon => pokemon.id === id);
}
// Select a Specific Pokemon
const selectPokemon=(id)=>{

    const pokemonWithId=searchPokemon(id);
    pokemonPopup(pokemonWithId);
}
// creat Pokemon Popup and display on page
const pokemonPopup=(pokemonWithId)=>{
    popupContainer.style.margin='0px';
    search.style.marginBottom='0px';
    popupContainer.innerHTML=`
   <div class="container-popup flex" id="popup" onclick="closePopup()" style="z-index: 9999">
         <div class="card-popup" onclick="event.stopPropagation()">
             <div class="flex ">
                <img class="popup-img" src="${pokemonWithId.image}" alt="err">
             </div>
       
             <div class="flex">
                <h3 class="popup-name">${pokemonWithId.name}</h3>
             </div>
             <div class="popup-chara">
               <div class="flex">
                   <p>~charachteristics~</p>
               </div>
            <div class="flex list-container">
                   <ol class="ol-status inline-block">
                       <li>HP</li>
                       <li>ATTACK</li>
                       <li>DEFINSE</li>
                       <li>SPICIAL ATTACK</li>
                       <li>SPECIAL ATTACK</li>
                       <li>SPEED</li>
                </ol>
                <ol class="ol-status-value inline-block">
                    <li>${pokemonWithId.hp}</li>
                    <li>${pokemonWithId.attack}</li>
                    <li>${pokemonWithId.defence}</li>
                    <li>${pokemonWithId.specialAttack}</li>
                    <li>${pokemonWithId.specialDefence}</li>
                    <li>${pokemonWithId.speed}</li>
                </ol>
            </div>
         </div>
       </div>
</div>`+popupContainer.innerHTML;
}
// Close Popup
const closePopup=()=>{
    const popupElement = document.getElementById('popup');
    popupElement.parentElement.removeChild(popupElement);

}