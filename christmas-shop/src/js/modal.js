export function createModal() {
    return {
        overlay: '',
        modal: '',
        modalCloseButton: '',
        generateModal(content) {
            this.overlay = document.createElement("div");
            this.overlay.classList.add("overlay");
            this.modal = document.createElement("div");
            this.modal.classList.add("modal");
            this.modalCloseButton = document.createElement("span");
            this.modalCloseButton.classList.add("modal-close-icon");
            this.modalCloseButton.innerHTML = `<svg width="40" height="36" viewBox="0 0 40 36" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M30 10L10 30" stroke="#181C29" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><path d="M10 10L30 30" stroke="#181C29" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
            this.generateContent(content);
            this.structureDomElements();
            this.closeHandler();
            document.body.append(this.overlay);
        },
        generateContent(content) {
            content.append(this.modalCloseButton);
            this.modal.append(content);
        },
        structureDomElements() {
            this.overlay.append(this.modal);
        },
        closeHandler() {
            this.modalCloseButton.addEventListener("click", (e) => {
                console.log(e);
                if (e.target.classList.contains("modal-close-icon")) {
                    document.querySelector(".overlay").remove();
                    document.documentElement.style.overflowY = "visible";
                }
            });
            this.overlay.addEventListener("click", (e) => {
                if (e.target.classList.contains("overlay")) {
                    document.querySelector(".overlay").remove();
                    document.documentElement.style.overflowY = "visible";
                }
            });
        }
    };
}