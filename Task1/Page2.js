const pokemonList=document.getElementById('pokemon-list');
const popupContainer=document.getElementById('popup-container');
const search=document.getElementById('search');
const apiLoader=document.getElementById('api-loader');
const pokeSearch=document.getElementById('poke-input');
let allPokemon=[];


function showLoading(){
    apiLoader.style.display="flex";
}
function hideLoading(){
    apiLoader.style.display="none";
}
function fetchPokemon(){
    showLoading();
const promises=[];
    for(let id=1;id<=150;id++) {
        const url = `https://pokeapi.co/api/v2/pokemon/${id}`;

        promises.push(fetch(url)
            .then((response) => {
                return response.json()
            }));
    }
    Promise.all(promises).then(results=>{
       allPokemon=results.map((data)=>({
                id: data.id,
                name:data.name,
                image:data.sprites['front_default'],
                type:data.types.map((tybe)=>
                tybe.type.name)
        }));

        allPokemon.sort((a,b)=>a.name.toLowerCase().localeCompare(b.name.toLowerCase()));
        displayPokemon(allPokemon);
        hideLoading();
    })
}
function displayPokemon(pokemon){

    pokemonList.innerHTML=pokemon.map(onePokemon => `
    <li class="card" style="margin-top: 5px" onclick="selectPokemon(${onePokemon.id})">
        <img class="pokemon-img" src="${onePokemon.image}" alt='err'/>
        <h3 class="pok-name">${onePokemon.name}</h3>
        <p class="poke-id">#${onePokemon.id}</p>
        <ul>
            <li>${onePokemon.type[0]}</li>
            <li>${onePokemon.type[1]}</li>
        </ul>
    </li>
`
    )
        .join("");

}
fetchPokemon();

function filterPokemon(value){
   const filteredPokemon=allPokemon.filter(onePokemon=>onePokemon.name.toLowerCase().includes(value.toLowerCase()));
   displayPokemon(filteredPokemon);
}

pokeSearch.addEventListener('input',function(event){
    const value=pokeSearch.value.toLowerCase().trim();
    filterPokemon(value);
})

async function selectPokemon(id){

    const api=`https://pokeapi.co/api/v2/pokemon/${id}`;
    const response=await fetch(api);
    const pokemonWithId=await response.json();
    pokemonPopup(pokemonWithId);
}
function pokemonPopup(pokemonWithId){
    popupContainer.style.margin='0px';
    search.style.marginBottom='0px';
    popupContainer.innerHTML=`
   <div class="container-popup" id="popup" style="width: 100%;height: 100%;z-index: 9999">
       <div class="card-popup">
       <div class="flex">
           <img class="popup-img" src="${pokemonWithId.sprites['front_default']}" alt="err">
           </div>
           <div class="flex">
           <button class="close-btn" onclick="closePopup()">Close Popup</button>
            </div>
           <div class="flex">
           <h3 class="popup-name">${pokemonWithId.name}</h3>
           </div>
               <div class="popup-chara">
               <div class="flex">
                   <p>~charachteristics~</p>
                   </div>
                   <dev class="flex">
                   <ol class="ol-status inline-block">
                       <li>HP</li>
                       <li>ATTACK</li>
                       <li>DEFINSE</li>
                       <li>SPICIAL ATTACK</li>
                       <li>SPECIAL ATTACK</li>
                       <li>SPEED</li>
                </ol>
                <ol class="ol-status-value inline-block">
                    <li>${pokemonWithId.stats[0].base_stat}</li>
                    <li>${pokemonWithId.stats[1].base_stat}</li>
                    <li>${pokemonWithId.stats[2].base_stat}</li>
                    <li>${pokemonWithId.stats[3].base_stat}</li>
                    <li>${pokemonWithId.stats[4].base_stat}</li>
                    <li>${pokemonWithId.stats[5].base_stat}</li>
                </ol>
                </dev>
            </div>
    </div>
</div>`+popupContainer.innerHTML;
}

function closePopup() {
    const popupElement = document.getElementById('popup');
    popupElement.parentElement.removeChild(popupElement);

}