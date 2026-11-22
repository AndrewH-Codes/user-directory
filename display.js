export function createUserCard(favorites, userList, user, onFavoriteClick) {
    const listItem = document.createElement("li"); 

    const favoriteButton = document.createElement("button");

    if (favorites.includes(user.id)){
        favoriteButton.textContent = "★ Favorited";
    } else {
        favoriteButton.textContent = "☆ Favorite";
    }

    listItem.classList.add("user-card");

    listHelper("h3", user.name, listItem);

    listHelper("p", "Email: " + user.email, listItem);

    listHelper("p", "Phone: " + user.phone, listItem);

    listHelper("p", "Company: " + user.company.name, listItem);

    listHelper("p", "Website: " + user.website, listItem);

    listHelper("p", "Address: " + user.address.street + ", " + user.address.suite + ", " + user.address.city + " " + user.address.zipcode, listItem);

    favoriteButton.addEventListener("click", onFavoriteClick);

    listItem.appendChild(favoriteButton);

    userList.appendChild(listItem);
}

function listHelper(type, content, listItem){
    const newElement = document.createElement(type);
    newElement.textContent = content;
    listItem.appendChild(newElement);
}

export function fillCityFilter(users, cityPicker) {
    const cities = users.map(user => user.address.city);

    cities.sort();

    const uniqueCities = [...new Set(cities)];

    uniqueCities.forEach(city => {
        const cityItem = document.createElement("option");
        cityItem.value = city;
        cityItem.textContent = city;
        cityPicker.appendChild(cityItem);
    })
}