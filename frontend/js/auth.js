const API = "http://localhost:5000/api/auth";


// REGISTER
async function register() {

    const name = document.getElementById("name").value;
    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;


    const res = await fetch(`${API}/register`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            name,
            email,
            password
        })
    });


    const data = await res.json();

    alert(data.message || "Registered successfully");

    if(res.ok){
        window.location.href = "login.html";
    }
}


// LOGIN
async function login(){

    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;


    const res = await fetch(`${API}/login`, {

        method:"POST",

        headers:{
            "Content-Type":"application/json"
        },

        body:JSON.stringify({
            email,
            password
        })

    });


    const data = await res.json();


    if(res.ok){

        localStorage.setItem("token", data.token);
        localStorage.setItem("userId", data.user.id);
        localStorage.setItem("name", data.user.name);


        alert("Login successful");

        window.location.href="index.html";

    }
    else{

        alert(data.message);

    }

}