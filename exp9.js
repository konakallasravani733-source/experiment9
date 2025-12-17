const container = document.getElementById("container");
const loadBtn = document.getElementById("loadBtn");

/* -------------------------------
   PROMISE-BASED API CALL
-------------------------------- */
function fetchDestinations() {
    return fetch("https://jsonplaceholder.typicode.com/posts?_limit=6")
        .then(response => response.json());
}

/* -------------------------------
   ASYNC / AWAIT API CALL
-------------------------------- */
async function fetchUsers() {
    const response = await fetch("https://jsonplaceholder.typicode.com/users");
    return response.json();
}

/* -------------------------------
   CHAINED PROMISE + ASYNC
-------------------------------- */
async function loadTravelData() {
    container.innerHTML = "<p>Loading destinations...</p>";

    try {
        const destinations = await fetchDestinations();

        fetchUsers()
            .then(users => {
                container.innerHTML = "";

                destinations.forEach((place, index) => {
                    const card = document.createElement("div");
                    card.className = "card";

                    card.innerHTML = `
                        <h3>${place.title.slice(0, 20)}</h3>
                        <p>${place.body.slice(0, 60)}...</p>
                        <small>Guide: ${users[index % users.length].name}</small>
                    `;

                    container.appendChild(card);
                });
            });

    } catch (error) {
        container.innerHTML = "<p>Error loading data</p>";
        console.error(error);
    }
}

/* -------------------------------
   EVENT LISTENER
-------------------------------- */
loadBtn.addEventListener("click", loadTravelData);
