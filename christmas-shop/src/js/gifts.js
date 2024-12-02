import { createCard } from './card.js';
import { cardData } from './cardData.js';
import { createModal } from './modal.js';

window.onload = function () {
    tabsClickHandler();
    burgerClickHandler();
    navbarClickHandler();
    OnResize();
    renderGiftCardsToDom();
    scrollHandler();
    cardClickHandler();
}

function scrollHandler() {
    window.addEventListener("scroll", () => {
        const scrollUpButton = document.querySelector(".scroll-to-top-button");
        if (window.innerWidth <= 768) {
            if (document.documentElement.scrollTop >= 300) {
                scrollUpButton.style.bottom = "8px";
            } else if (document.documentElement.scrollTop < 300) {
                scrollUpButton.style.bottom = "-100vh";
            }
        } else {
            scrollUpButton.style.bottom = "-100vh";
        }
    });
}


function generateCards(cardData) {
    let cards = []
    for (let card of cardData) {
        cards.push(createCard(card));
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

function OnResize() {
    window.addEventListener("resize", (e) => {
        if (window.innerWidth > 768) {
            let hamburgerButton = document.querySelector(".hamburger-button");
            closeMenu(hamburgerButton);
        }
    })
}

function navbarClickHandler() {
    document.querySelector(".navigation-content").addEventListener("click", (e) => {
        if (e.target.innerText == "CONTACTS") {
            let hamburgerButton = document.querySelector(".hamburger-button");
            closeMenu(hamburgerButton);
        }
    })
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


function tabsClickHandler() {
    document.querySelector(".tabs").addEventListener("click", (e) => {
        if (e.target.classList.contains('tab')) {
            let activeTab = e.target;
            removeSelectedTab();
            addSelectedTab(activeTab);
            if (activeTab.innerText == "ALL") {
                showAllGifts();
            } else {
                showOtherGifts(activeTab.innerText);
            }
        }
    })
}





function removeSelectedTab() {
    let tabList = document.querySelectorAll(".tab");
    console.log(tabList);
    for (const tabElement of tabList) {
        tabElement.classList.remove("tab-selected");
    }
}

function addSelectedTab(tabToSelect) {
    tabToSelect.classList.add("tab-selected");
}

function showAllGifts() {
    let gifts = document.querySelectorAll(".gift-items .card");
    for (const gift of gifts) {
        gift.classList.remove("hidden");
    }
}

function showOtherGifts(categoryTab) {
    let gifts = document.querySelectorAll(".gift-items .card");
    showAllGifts();
    for (const gift of gifts) {
        let giftCategory = gift.querySelector(".gift-text h4").innerText;
        if (giftCategory !== categoryTab) {
            gift.classList.add("hidden");
        }
    }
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