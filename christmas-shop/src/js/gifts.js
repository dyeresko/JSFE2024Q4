window.onload = function() {
    tabsClickHandler();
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