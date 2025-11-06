/*  create a holder for 6 pokemon
    the first one's type will determine the remain 5 that are chosen
    API data needed:
    poke id
    poke name
    poke type/s
    poke sprites
    create html items
    assign data to new html elements
    append items to parent
*/
const showThatPoke = (pokeAboutMe) => {
    const name = pokeAboutMe.name;
    const portrait = pokeAboutMe.sprites.front_default;
    let div = document.createElement('div');
    let img = document.createElement('img');
    let span = document.createElement('span');
    div.className = 'daVinci';
    span.innerText = name;
    img.src = portrait;
    div.appendChild(span);
    div.appendChild(img);
    let pokePen = document.getElementsByClassName('pokePicGallery');
    console.log(pokePen);
    pokePen[0].appendChild(div);
};

const genId = max => Math.floor(Math.random() * (max + 1));

const catchThatPoke = async () => {
  try {
    let pokeDex = [];
    const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${genId(1000)}/`);
    const data = await response.json();
    pokeDex.push(data);
    const typeUrl = data.types[0].type.url;
    const typeResponse = await fetch(typeUrl);
    const typeData = await typeResponse.json();
    while(pokeDex.length <= 5){
        let pokeId = genId(typeData.pokemon.length);
        if(!pokeDex.includes(typeData.pokemon[pokeId].pokemon.name)){
            let getNewPoke = await fetch(`https://pokeapi.co/api/v2/pokemon/${typeData.pokemon[pokeId].pokemon.name}/`);
            let newPokeAdd = await getNewPoke.json();
            if(newPokeAdd.sprites.front_default != null){
                pokeDex.push(newPokeAdd);
            };
        };   
    };
    for(let poke of pokeDex){
        showThatPoke(poke);
    };
    document.getElementById('pokeButton').value = false;
    return pokeDex

  } catch (error) {
    console.log("Error:", error);
  }
};

const gen = document.getElementById("pokeButton");
let hasMadeStuff = false;
gen.addEventListener("click",() => {
    document.getElementsByClassName('pokePicGallery')[0].innerHTML = ""
    catchThatPoke();
});
      
/** 
 * Todo:
 * remove timeout and reload
 * have main func delete children of container for new team
 * format pokecard
 * stand in data for css formatting
 **/