export function createCard({id, image, category, cardName}) {
    return {
      id,
      image,
      category,
      cardName,
      generateCard() {
        let template = "";
        let card = document.createElement('div');
        card.className = "card";
        card.setAttribute('data-id', this.id);
        template += `<img src="${this.image}" alt="${this.category}" class="card-image">`
        template += `<div class="gift-text">`;
        template += `<h4 class="${this.category.split(" ").join("-")}">${this.category}</h4>`
        template += `<h3>${this.cardName}</h3>`
        template += `</div>`
        card.innerHTML = template;
        return card;
      }
    };
  }