export class Modal {
  overlay;
  modal;
  modalCloseButton;
  generateModal(content) {
    this.overlay = document.createElement("div");
    this.overlay.classList.add("overlay");
    this.modal = document.createElement("div");
    this.modal.classList.add("modal");
    this.modalCloseButton = document.createElement("span");
    this.modalCloseButton.classList.add("modal-close-icon");
    let img = document.createElement("img");
    img.classList.add("icon");
    img.src = "./svg/cross.svg";
    this.modalCloseButton.append(img);
    this.generateContent(content);
    this.structureDomElements();
    this.closeHandler();
    document.body.append(this.overlay);
  }
  generateContent(content) {
    content.prepend(this.modalCloseButton);
    this.modal.append(content);
  }
  structureDomElements() {
    this.overlay.append(this.modal);
  }
  closeHandler() {
    this.modalCloseButton.addEventListener("click", (e) => {
        if (e.target.classList.contains("icon")) {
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
}