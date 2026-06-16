function generateProfile(){

    let name = document.getElementById("name").value;
    let role = document.getElementById("role").value;
    let image = document.getElementById("image").value;
    let bio = document.getElementById("bio").value;

    if(name === "" || role === "" || image === "" || bio === ""){
        alert("Please fill all fields!");
        return;
    }

    // Simulating POST request to backend
    let profileData = {
        name: name,
        role: role,
        image: image,
        bio: bio
    };

    // Simulate backend response delay
    setTimeout(() => {

        localStorage.setItem("profile", JSON.stringify(profileData));

        showProfile(profileData);

    }, 500);
}

function showProfile(data){

    let container = document.getElementById("cardContainer");

    container.innerHTML = `
    <div class="card">
        <img src="${data.image}" alt="profile">
        <h2>${data.name}</h2>
        <h4>${data.role}</h4>
        <p>${data.bio}</p>
    </div>
    `;
}

// Load saved profile on refresh
window.onload = function(){
    let saved = JSON.parse(localStorage.getItem("profile"));

    if(saved){
        showProfile(saved);
    }
}