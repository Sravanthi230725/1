const coffees = [
    { id: 1, name: "Espresso" },
    { id: 2, name: "Cappuccino" },
    { id: 3, name: "Latte" },
    { id: 4, name: "Mocha" }
];

// Initialize votes if not exist
function initVotes(){
    let votes = JSON.parse(localStorage.getItem("coffeeVotes"));

    if(!votes){
        votes = {};
        coffees.forEach(c => {
            votes[c.id] = 0;
        });

        localStorage.setItem("coffeeVotes", JSON.stringify(votes));
    }
}

function render(){

    let votes = JSON.parse(localStorage.getItem("coffeeVotes"));

    let list = document.getElementById("coffeeList");
    list.innerHTML = "";

    coffees.forEach(coffee => {

        list.innerHTML += `
        <div class="card">
            <h2>${coffee.name}</h2>

            <div class="vote">
                Votes: ${votes[coffee.id]}
            </div>

            <button onclick="vote(${coffee.id})">
                Vote 👍
            </button>
        </div>
        `;
    });
}

function vote(id){

    let votes = JSON.parse(localStorage.getItem("coffeeVotes"));

    votes[id]++;

    localStorage.setItem("coffeeVotes", JSON.stringify(votes));

    render();
}

initVotes();
render();