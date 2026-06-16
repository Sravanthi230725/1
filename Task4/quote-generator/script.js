
// API URL
const API = "https://api.quotable.io/random";

async function getQuote(){

    try{

        let res = await fetch(API);
        let data = await res.json();

        document.getElementById("quote").innerText =
        `"${data.content}"`;

        document.getElementById("author").innerText =
        `— ${data.author}`;

        saveHistory(data);

    }catch(error){
        console.log(error);
    }
}

// Save to "database" (LocalStorage)
function saveHistory(data){

    let history = JSON.parse(localStorage.getItem("quotes")) || [];

    history.unshift(data);

    localStorage.setItem("quotes", JSON.stringify(history));

    renderHistory();
}

// Show history
function renderHistory(){

    let history = JSON.parse(localStorage.getItem("quotes")) || [];

    let box = document.getElementById("history");
    box.innerHTML = "";

    history.forEach(item => {

        box.innerHTML += `
        <div class="history-item">
            <p>${item.content}</p>
            <small>— ${item.author}</small>
        </div>
        `;
    });
}

// Load history on page load
renderHistory();