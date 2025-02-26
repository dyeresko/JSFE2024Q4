import './news.css';
import { Article, DrawFunction, INews, Modal } from '../../../types/index';

class News implements INews {
    public draw: DrawFunction<Article[]>;
    constructor() {
        this.draw = (data: Article[]) => {
            const news = data.length >= 10 ? data.filter((_item: Article, idx: number) => idx < 10) : data;

            const fragment: DocumentFragment = document.createDocumentFragment();
            const newsItemTemp: HTMLTemplateElement = document.querySelector('#newsItemTemp') as HTMLTemplateElement;

            news.forEach((item: Article, idx: number) => {
                const newsClone: DocumentFragment = newsItemTemp.content.cloneNode(true) as DocumentFragment;
                if (newsClone !== null) {
                    const newsItem: HTMLElement = newsClone.querySelector('.news__item') as HTMLElement;
                    if (idx % 2 && newsItem) newsItem.classList.add('alt');

                    const newsPhoto: HTMLElement = newsClone.querySelector('.news__meta-photo') as HTMLElement;
                    newsPhoto.style.backgroundImage = `url(${item.urlToImage || 'img/news_placeholder.jpg'})`;
                    const newsAuthor: HTMLElement = newsClone.querySelector('.news__meta-author') as HTMLElement;
                    newsAuthor.textContent = item.author || item.source.name;
                    const newsDate: HTMLElement = newsClone.querySelector('.news__meta-date') as HTMLElement;
                    newsDate.textContent = item.publishedAt.slice(0, 10).split('-').reverse().join('-');
                    const newsDescriptionTitle: HTMLElement = newsClone.querySelector(
                        '.news__description-title'
                    ) as HTMLElement;
                    newsDescriptionTitle.textContent = item.title;
                    const newsDescriptionSource: HTMLElement = newsClone.querySelector(
                        '.news__description-source'
                    ) as HTMLElement;
                    newsDescriptionSource.textContent = item.source.name;
                    const newsDescriptionContent: HTMLElement = newsClone.querySelector(
                        '.news__description-content'
                    ) as HTMLElement;
                    newsDescriptionContent.textContent = item.description;
                    const newsReadMoreA: HTMLElement = newsClone.querySelector('.news__read-more a') as HTMLElement;
                    newsReadMoreA.setAttribute('href', item.url);
                    fragment.append(newsClone);
                }
            });
            const newsElement: HTMLElement = document.querySelector('.news') as HTMLElement;

            newsElement.innerHTML = '';
            const modal = new Modal();
            modal.generateModal(fragment);
            document.documentElement.style.overflowY = 'hidden';
        };
    }
}

export default News;
