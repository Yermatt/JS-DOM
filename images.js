// 1. Récupérer les éléments HTML des 2 boutons (left et right)
let btnLeft = document.querySelector("button.left")
let btnRight = document.querySelector("button.right")
console.log(btnRight)
console.log(btnLeft)


// 2. Ajouter des écouteurs d'événement à ces 2 boutons
btnLeft.addEventListener("click", slideLeft)
btnRight.addEventListener("click", slideRight)

// 3. Ecrire les fonctions de rappel (callback)
let divSelection = document.querySelectorAll(".slide")
console.log(divSelection)
let i = 0;
// let dataset = parseFloat(divSelection[i].dataset.index)

function slideRight(){
    console.log(divSelection[i].dataset.index)
    if (divSelection[i].dataset.index == "0"){
        divSelection[i].classList.remove("active")
        divSelection[i].classList.add("hidden")
        divSelection[i+1].classList.remove("hidden")
        divSelection[i+1].classList.add("active")
        i++
    }else if (divSelection[i].dataset.index == "1"){
        divSelection[i].classList.remove("active")
        divSelection[i].classList.add("hidden")
        divSelection[i+1].classList.remove("hidden")
        divSelection[i+1].classList.add("active")
        i++
    }else if (divSelection[i].dataset.index == "2"){
        divSelection[i].classList.remove("active")
        divSelection[i].classList.add("hidden")
        divSelection[i-2].classList.remove("hidden")
        divSelection[i-2].classList.add("active")
        i = 0;
    }
}

function slideLeft() {
    console.log(divSelection[i].dataset.index)
    if (divSelection[i].dataset.index == "0"){
        divSelection[i].classList.remove("active")
        divSelection[i].classList.add("hidden")
        divSelection[2].classList.remove("hidden")
        divSelection[2].classList.add("active")
        i = 2;
    }else if (divSelection[i].dataset.index == "1"){
        divSelection[i].classList.remove("active")
        divSelection[i].classList.add("hidden")
        divSelection[i-1].classList.remove("hidden")
        divSelection[i-1].classList.add("active")
        i--
    }else if (divSelection[i].dataset.index == "2"){
        divSelection[i].classList.remove("active")
        divSelection[i].classList.add("hidden")
        divSelection[i-1].classList.remove("hidden")
        divSelection[i-1].classList.add("active")
        i--
    }
}

function rotate(from, to){
    divSelection[from].classList.remove("active")
    divSelection[from].classList.add("hidden")
    divSelection[to].classList.remove("hidden")
    divSelection[to].classList.add("active")
}

