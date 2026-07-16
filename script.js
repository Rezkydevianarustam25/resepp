function showRecipe(title, recipe){

    document.getElementById("title").innerHTML = title;

    document.getElementById("recipe").innerHTML = recipe;

    document.getElementById("modal").style.display = "block";

}

function closeModal(){

    document.getElementById("modal").style.display = "none";

}

window.onclick=function(e){

    if(e.target==document.getElementById("modal")){

        closeModal();

    }

}

const search=document.getElementById("search");

// splash: klik untuk masuk
window.addEventListener("DOMContentLoaded", function () {
    const splash = document.getElementById("splash");
    const mainContent = document.getElementById("main-content");

    if (splash && mainContent) {
        splash.addEventListener("click", function () {
            splash.style.display = "none";
            mainContent.style.display = "block";
        });
    }
});

search.addEventListener("keyup",function(){

    let value=search.value.toLowerCase();

    let cards=document.querySelectorAll(".card");

    cards.forEach(function(card){

        let title=card.querySelector("h2").textContent.toLowerCase();

        if(title.includes(value)){

            card.style.display="block";

        }else{

            card.style.display="none";

        }

    });

});
