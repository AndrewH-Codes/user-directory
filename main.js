import { fetchUsers } from "./api.js";
import { loadFavorites, saveFavorites } from "./storage.js";
import { createUserCard, fillCityFilter } from "./display.js";

const reloadUsersButton = document.getElementById("reloadUsersButton");
const statusLine = document.getElementById("status");
const userList = document.getElementById("userList");
const searchInput = document.getElementById("searchInput");
const optionPicker = document.getElementById("optionPicker");
const cityPicker = document.getElementById("cityPicker");
const showFavorites = document.getElementById("showFavorites");
const showFavoritesLabel = document.getElementById("showFavoritesLabel");
let users = [];
let favorites = [];

async function startUp(){
    try {
        statusLine.textContent = "Loading users...";

        reloadUsersButton.disabled = true;
        reloadUsersButton.hidden = true;

        users = await fetchUsers();

        favorites = loadFavorites();
            
        citySearchFilterDisplay();

        statusLine.textContent = users.length + " Users successfully loaded!";

        fillCityFilter(users, cityPicker);

        searchInput.hidden = false;

        optionPicker.hidden = false;

        cityPicker.hidden = false;

        showFavorites.hidden = false;

        showFavoritesLabel.hidden = false;

    } catch (error) {
        statusLine.textContent = "Failed to load users. Please try again."
        userList.innerHTML = "";
        searchInput.hidden = true;
        optionPicker.hidden = true;
        cityPicker.hidden = true;
        reloadUsersButton.hidden = false;
        reloadUsersButton.disabled = false;
        showFavorites.hidden = true;
        showFavoritesLabel.hidden = true;
        users = [];
        console.log(error);

    }
}

function citySearchFilterDisplay() {
    const searchTerm = searchInput.value.toLowerCase();
    
    let filteredUsers = users.filter((user) => {
        return user.name.toLowerCase().includes(searchTerm);
    });

    if (showFavorites.checked){
        filteredUsers = filteredUsers.filter((user) => {
            return favorites.includes(user.id);
        })
    }

    userList.innerHTML = "";

    const city = cityPicker.value;

    if(city !== "noFilter"){
        filteredUsers = filteredUsers.filter((user) => {
            return user.address.city === city;
        });
    }

    const option = optionPicker.value;

    if (option === "nameA-Z"){

        filteredUsers.sort((a,b) => a.name.localeCompare(b.name));
        
    } else if (option === "nameZ-A"){

        filteredUsers.sort((a,b) => b.name.localeCompare(a.name));

    } else if (option === "cityA-Z"){

        filteredUsers.sort((a,b) => a.address.city.localeCompare(b.address.city));

    } 

    statusLine.textContent = filteredUsers.length + " Users found!";

    if (filteredUsers.length === 0) {
        statusLine.textContent = "No users found."
    }

    filteredUsers.forEach(user => {
        createUserCard(favorites, userList, user, () => toggleFavorite(user.id));
    });
}

function toggleFavorite(id){
    if (!favorites.includes(id)){
        favorites.push(id);
    } 
    else {
        favorites = favorites.filter(favorite => favorite !== id);
    }
    saveFavorites(favorites);
    citySearchFilterDisplay();
}

startUp();
reloadUsersButton.addEventListener("click", startUp);
searchInput.addEventListener("input", citySearchFilterDisplay);
optionPicker.addEventListener("change", citySearchFilterDisplay);
cityPicker.addEventListener("change", citySearchFilterDisplay);
showFavorites.addEventListener("change", citySearchFilterDisplay);