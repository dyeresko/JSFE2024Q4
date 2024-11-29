window.onload = function() {
    burgerClickHandler();
    navbarClickHandler();
    OnResize();
}


function OnResize() {
    window.addEventListener("resize", (e) => {
        if (window.innerWidth > 768) {
            closeMenu();
        }
    })
}


function navbarClickHandler() {
    document.querySelector(".navigation-content").addEventListener("click", (e) => {
        if (e.target.innerText !== "GIFTS")
        {
            closeMenu();
        }
    })
}

function burgerClickHandler() {
    document.querySelector(".burger-icon").addEventListener("click", (e) => {
        let burgerImage = document.querySelector(".burger-image");
        if (burgerImage.classList.contains("open")) {
            displayMenu();
        } else if (burgerImage.classList.contains("close")) {
            closeMenu();
        }
    })
}

function displayMenu() {
    let burgerImage = document.querySelector(".burger-image")
    burgerImage.classList.add("hidden-burger");
    let navigationMenu = document.querySelector(".navigation-menu");
    navigationMenu.style.right = 0;
    document.documentElement.style.overflowY = "hidden";
    setTimeout(() => {
        burgerImage.src = "./images/BurgerClose.svg";
        burgerImage.classList.remove("hidden-burger");
        burgerImage.classList.remove("open");
        burgerImage.classList.add("close");
    }, 500)
}

function closeMenu() {
    let burgerImage = document.querySelector(".burger-image")
    burgerImage.classList.add("hidden-burger");
    let navigationMenu = document.querySelector(".navigation-menu");
    navigationMenu.style.right = "-100vw";
    document.documentElement.style.overflowY = "scroll";
    setTimeout(() => {
        burgerImage.src = "./images/Burger.svg";
        burgerImage.classList.remove("hidden-burger");
        burgerImage.classList.remove("close");
        burgerImage.classList.add("open");
    }, 500)
}