
// Team data
let team = [
    { id: 1, name: "Aarav", role: "Frontend Dev", available: true },
    { id: 2, name: "Diya", role: "Backend Dev", available: false },
    { id: 3, name: "Rahul", role: "UI Designer", available: true },
    { id: 4, name: "Sara", role: "Project Manager", available: false }
];

// Load from localStorage if exists
function loadData(){
    let saved = localStorage.getItem("team");
    if(saved){
        team = JSON.parse(saved);
    }
}

function saveData(){
    localStorage.setItem("team", JSON.stringify(team));
}

// Render UI
function renderTeam(){

    let container = document.getElementById("teamList");
    container.innerHTML = "";

    team.forEach(member => {

        container.innerHTML += `
        <div class="team-card">

            <div class="info">
                <h3>${member.name}</h3>
                <p>${member.role}</p>

                <span class="status ${
                    member.available ? "available" : "unavailable"
                }">
                    ${member.available ? "Available" : "Busy"}
                </span>
            </div>

            <label class="switch">
                <input type="checkbox"
                ${member.available ? "checked" : ""}
                onchange="toggleStatus(${member.id})">

                <span class="slider"></span>
            </label>

        </div>
        `;
    });
}

// Toggle availability
function toggleStatus(id){

    team = team.map(member => {
        if(member.id === id){
            member.available = !member.available;
        }
        return member;
    });

    saveData();
    renderTeam();
}

// Init
loadData();
renderTeam();