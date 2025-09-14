const pokemonList=document.getElementById('pokemon-list');
const popupContainer=document.getElementById('popup-container');
const search=document.getElementById('search');
const apiLoader=document.getElementById('api-loader');
const pokeSearch=document.getElementById('poke-input');
const pokeNotExist=document.getElementById('poke-not-exist');
let allPokemon=[];


function showLoading(){
    apiLoader.style.display="flex";
}
function hideLoading(){
    apiLoader.style.display="none";
}
function fetchPokemon(){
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
                    return response.json()
                }));
        }
    }

    Promise.allSettled(promises).then(results=>{
       allPokemon=results.filter(r=>r.status==="fulfilled").map((data)=>({
                id: data.value.id,
                name:data.value.name,
                image:data.value.sprites['front_default'],
                type:data.value.types.map((tybe)=>
                tybe.type.name)
        }));

        allPokemon.sort((a,b)=>a.name.toLowerCase().localeCompare(b.name.toLowerCase()));
        displayPokemon(allPokemon);
        hideLoading();
    })
}
function displayPokemon(pokemon){

    pokemonList.innerHTML=pokemon.map(onePokemon => `
    <li class="card" style="margin-top: 5px;" onclick="selectPokemon(${onePokemon.id})">
        <img class="pokemon-img" src="${onePokemon.image}" alt='err'/>
        <h3 class="pok-name">${onePokemon.name}</h3>
        <p class="poke-id">#${onePokemon.id}</p>
        <!--
        <ul>
            <li></li>
            <li></li>
        </ul>
    -->
`
    )
        .join("");

}
fetchPokemon();

function filterPokemon(value){
   const filteredPokemon=allPokemon.filter(onePokemon=>onePokemon.name.toLowerCase().includes(value.toLowerCase()));
   if(filteredPokemon.length !== 0){
       displayPokemon(filteredPokemon);
       pokeNotExist.innerText="";
   }else{
       displayPokemon(filteredPokemon);
       pokeNotExist.innerText="The Pokemon does not exist.......";
   }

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
   <div class="container-popup flex" id="popup" onclick="closePopup()" style="z-index: 9999">
         <div class="card-popup">
             <div class="flex">
                <img class="popup-img" src="${pokemonWithId.sprites['front_default']}" alt="err">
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
                    <li>${pokemonWithId.stats[0].base_stat}</li>
                    <li>${pokemonWithId.stats[1].base_stat}</li>
                    <li>${pokemonWithId.stats[2].base_stat}</li>
                    <li>${pokemonWithId.stats[3].base_stat}</li>
                    <li>${pokemonWithId.stats[4].base_stat}</li>
                    <li>${pokemonWithId.stats[5].base_stat}</li>
                </ol>
            </div>
         </div>
       </div>
</div>`+popupContainer.innerHTML;
}

function closePopup() {
    const popupElement = document.getElementById('popup');
    popupElement.parentElement.removeChild(popupElement);

}