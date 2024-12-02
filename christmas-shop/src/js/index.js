import { createCard } from './card.js';
import { cardData } from './cardData.js';
import { createModal } from './modal.js';



window.onload = function () {
    burgerClickHandler();
    navbarClickHandler();
    onResize();
    sliderButtonClickHandler();
    createTimer();
    renderGiftCardsToDom();
    cardClickHandler();
}


function generateCards(cardData) {
    let cards = []
    let usedCardsIDs = [];
    for (let i = 0; i < 4; i++) {
        let randomNumber = Math.floor(Math.random() * 35);
        while (usedCardsIDs.includes(randomNumber)) {
            randomNumber = Math.floor(Math.random() * 35);
        }
        usedCardsIDs.push(randomNumber);
        cards.push(createCard(cardData[randomNumber]));
    }
    return cards;
}

function renderGiftCardsToDom() {
    let giftCards = getGiftItemsContainer();
    for (let card of generateCards(cardData)) {
        giftCards.append(card.generateCard());
    }
}

function getGiftItemsContainer() {
    const giftItemsContainer = document.querySelector(".gift-items");
    giftItemsContainer.innerHTML = "";
    return giftItemsContainer;
}


function createTimer() {
    const newYear = new Date("2025-01-01");
    let now = new Date();
    const diffTime = (newYear - now);
    document.querySelector(".days").innerText = Math.floor((diffTime / 1000) / (24 * 3600));
    document.querySelector(".hours").innerText = Math.floor((diffTime / 1000) % (24 * 3600) / 3600);
    document.querySelector(".minutes").innerText = Math.floor(((diffTime / 1000) % 3600) / 60);
    document.querySelector(".seconds").innerText = Math.floor((diffTime / 1000) % 60);
    setInterval(() => {
        let now = new Date();
        const diffTime = (newYear - now);

        document.querySelector(".days").innerText = Math.floor((diffTime / 1000) / (24 * 3600));
        document.querySelector(".hours").innerText = Math.floor((diffTime / 1000) % (24 * 3600) / 3600);
        document.querySelector(".minutes").innerText = Math.floor(((diffTime / 1000) % 3600) / 60);
        document.querySelector(".seconds").innerText = Math.floor((diffTime / 1000) % 60);

    }, 1000);
}


function sliderButtonClickHandler() {
    let slider = document.querySelector(".slider-row");
    let currentPosition = 0;
    let clickCount = 0;
    let widthOfSlider = slider.offsetWidth;
    let visibleArea = document.querySelector(".slider-content").offsetWidth;
    let numberOfClicks = 3;
    let distanceToMoveSlider = (widthOfSlider - visibleArea) / numberOfClicks;
    if (window.innerWidth < 769) {
        numberOfClicks = 6;
    }
    window.addEventListener("resize", (e) => {
        currentPosition = 0;
        clickCount = 0;
        slider.style.transform = `translateX(${currentPosition}px)`;
        document.querySelector(".slider-button.left").classList.add("disabled-button");
        document.querySelector(".slider-button.right").classList.remove("disabled-button");
        widthOfSlider = slider.offsetWidth;
        visibleArea = document.querySelector(".slider-content").offsetWidth;
        if (window.innerWidth < 769) {
            numberOfClicks = 6;
        } else {
            numberOfClicks = 3;
        }
        distanceToMoveSlider = (widthOfSlider - visibleArea) / numberOfClicks;
    });
    document.querySelector(".slider-buttons").addEventListener("click", (e) => {
        if (e.target.classList.contains("right")) {
            currentPosition = currentPosition - distanceToMoveSlider;
            console.log(currentPosition);
            slider.style.transform = `translateX(${currentPosition}px)`;
            clickCount++;
        }
        if (clickCount >= numberOfClicks) {
            document.querySelector(".slider-button.right").classList.add("disabled-button");
        } else {
            document.querySelector(".slider-button.right").classList.remove("disabled-button");
        }
        if (e.target.classList.contains("left")) {
            currentPosition = currentPosition + distanceToMoveSlider;
            slider.style.transform = `translateX(${currentPosition}px)`;
            clickCount--;
        }
        if (clickCount <= 0) {
            document.querySelector(".slider-button.left").classList.add("disabled-button");
        } else {
            document.querySelector(".slider-button.left").classList.remove("disabled-button");
        }
    });
}

function onResize() {
    window.addEventListener("resize", (e) => {
        let hamburgerButton = document.querySelector(".hamburger-button");
        if (window.innerWidth > 768) {
            closeMenu(hamburgerButton);
        }
    });
}


function navbarClickHandler() {
    document.querySelector(".navigation-content").addEventListener("click", (e) => {
        let hamburgerButton = document.querySelector(".hamburger-button");
        if (e.target.classList.contains("nav-item")) {
            if (e.target.innerText !== "GIFTS") {
                closeMenu(hamburgerButton);
            }
        }
    });
}

function burgerClickHandler() {
    document.querySelector(".burger-icon").addEventListener("click", (e) => {
        let hamburgerButton = document.querySelector(".hamburger-button");
        if (hamburgerButton.classList.contains("open")) {
            displayMenu(hamburgerButton);
        } else if (hamburgerButton.classList.contains("close")) {
            closeMenu(hamburgerButton);
        }
    });
}

function animateBurgerOpenToOpen() {
    let hamburgerButtonAfter = document.querySelector(".hamburger-button-top");
    let hamburgerButtonBefore = document.querySelector(".hamburger-button-bottom");
    hamburgerButtonAfter.style.rotate = "";
    hamburgerButtonAfter.style.transform = "";
    hamburgerButtonAfter.style.top = "";
    hamburgerButtonBefore.style.rotate = "";
    hamburgerButtonBefore.style.transform = "";
    hamburgerButtonBefore.style.top = "";

}


function animateBurgerOpenToClose() {
    let hamburgerButtonAfter = document.querySelector(".hamburger-button-top");
    let hamburgerButtonBefore = document.querySelector(".hamburger-button-bottom");
    hamburgerButtonAfter.style.rotate = "45deg";
    hamburgerButtonAfter.style.transform = "scaleX(calc(20 / 14.65))";
    hamburgerButtonAfter.style.top = "31px";
    hamburgerButtonBefore.style.rotate = "-45deg";
    hamburgerButtonBefore.style.transform = "scaleX(calc(20 / 14.65))";
    hamburgerButtonBefore.style.top = "31px";

}


function displayMenu(hamburgerButton) {
    let navigationMenu = document.querySelector(".navigation-menu");
    navigationMenu.style.right = 0;
    document.documentElement.style.overflowY = "hidden";
    hamburgerButton.classList.add("close");
    hamburgerButton.classList.remove("open");
    animateBurgerOpenToClose();
}

function closeMenu(hamburgerButton) {
    let navigationMenu = document.querySelector(".navigation-menu");
    hamburgerButton.classList.remove("close");
    hamburgerButton.classList.add("open");
    navigationMenu.style.right = "-100vw";
    document.documentElement.style.overflowY = "scroll";
    animateBurgerOpenToOpen();
}


function cardClickHandler() {
    document.querySelector(".gift-items").addEventListener("click", (e) => {
        if (e.target.closest(".card")) {
            let clickedCardId = e.target.closest(".card").getAttribute("data-id");
            let clickedCardData = getCardId(clickedCardId);
            generateCardModal(createCard(clickedCardData).generateModalCard());
            document.documentElement.style.overflowY = "hidden";
        }
    });
}

function getCardId(id) {
    return cardData.find(card => card.id == id);
}

function generateCardModal(content) {
    let modal = createModal();
    modal.generateModal(content);
}