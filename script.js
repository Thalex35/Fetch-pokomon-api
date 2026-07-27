
async function fetchData(){

    try{

        const pokemonName = document.getElementById("pokemonName").value.trim().toLowerCase();
        const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${pokemonName}`);
        const ErrorMessage = document.querySelector(".ErrorM");

        if (!response.ok){
            ErrorMessage.classList.remove("hidden");
            ErrorMessage.textContent = "Couldn't resolve resource";
            throw new Error("Couldn't resolve resource");
        }

        const data = await response.json();
        const pokemonSprites = data.sprites.front_default;
        const imgElement = document.getElementById("pokemonSprites");
        ErrorMessage.classList.add("hidden");
        
        imgElement.src = pokemonSprites;
        imgElement.style.display = "block";
    }
    catch(error){
        const ErrorMessage = document.querySelector("ErrorM");
        ErrorMessage.classList.remove("hidden");
        ErrorMessage.textContent = error;
    }
   
}

const button = document.getElementById("button");

button.addEventListener("click", (event) => {
    event.preventDefault();

    fetchData();
})

const pokemonName = document.getElementById("pokemonName");

pokemonName.addEventListener("keydown", (event) => {
    if (event.key === "Enter"){
        fetchData();
    }
})