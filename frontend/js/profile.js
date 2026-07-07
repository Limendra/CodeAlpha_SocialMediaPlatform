const API = "http://localhost:5000/api";


let profileId;


async function loadProfile(){

    profileId = localStorage.getItem("userId");


    const res =
    await fetch(`${API}/users/${profileId}`);


    const user =
    await res.json();


    document.getElementById("username").innerText =
    user.name;


    document.getElementById("email").innerText =
    user.email;


    document.getElementById("followers").innerText =
    user.followers.length;


    document.getElementById("following").innerText =
    user.following.length;


}



async function followUser(){

    const currentUser =
    localStorage.getItem("userId");


    await fetch(`${API}/users/follow/${profileId}`,
    {

        method:"PUT",

        headers:{
            "Content-Type":"application/json"
        },

        body:JSON.stringify({

            userId: currentUser

        })

    });


    alert("Followed successfully");

    loadProfile();

}


loadProfile();