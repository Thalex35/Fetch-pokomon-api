
async function fetchData(){

    try{

        const pokemonName = document.getElementById("pokemonName").value.toLowerCase();
        const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${pokemonName}`);

        if (!response.ok){
            throw new Error("Couldn't resolve resource")
        }

        const data = await response.json();
        console.log(data)
    }
    catch(error){
        console.error(error);
    }
   
}

const button = document.getElementById("button");

button.addEventListener("click", (event) => {
    event.preventDefault();

    fetchData();
})