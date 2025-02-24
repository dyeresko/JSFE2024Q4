import { DrawFunction, Source } from '../../../types/index';
import './sources.css';

class Sources {
    public draw: DrawFunction<Source[]>;
    constructor() {
        this.draw = (data: Source[]) => {
            console.log(data);
            const fragment: DocumentFragment = document.createDocumentFragment();
            const sourceItemTemp: HTMLTemplateElement = document.querySelector(
                '#sourceItemTemp'
            ) as HTMLTemplateElement;
            const arr: string[] = ['all'];
            data.forEach((item: Source) => {
                arr.push(item.category);
                const sourceClone: DocumentFragment = sourceItemTemp.content.cloneNode(true) as DocumentFragment;
                if (sourceClone !== null) {
                    const sourceItemName: HTMLElement = sourceClone.querySelector('.source__item-name') as HTMLElement;
                    sourceItemName.textContent = item.name;
                    const sourceItem: HTMLElement = sourceClone.querySelector('.source__item') as HTMLElement;
                    sourceItem.setAttribute('data-source-id', item.id);
                    sourceItem.setAttribute('data-source-category', item.category);
                    fragment.append(sourceClone);
                }
            });
            const categoryFragment: DocumentFragment = document.createDocumentFragment();
            const set = new Set(arr);
            set.forEach((category: string) => {
                const sourceClone: DocumentFragment = sourceItemTemp.content.cloneNode(true) as DocumentFragment;
                if (sourceClone !== null) {
                    const sourceItemName: HTMLElement = sourceClone.querySelector('.source__item-name') as HTMLElement;
                    sourceItemName.textContent = category;
                    const sourceItem: HTMLElement = sourceClone.querySelector('.source__item') as HTMLElement;
                    sourceItem.setAttribute('data-source-id', category);
                    sourceItem.classList.add('tab');
                    if (category === 'all') {
                        sourceItem.classList.add('tab-selected');
                    }

                    categoryFragment.append(sourceClone);
                }
            });
            const categoryElement: HTMLElement = document.querySelector('.categories') as HTMLElement;
            const sourcesElement: HTMLElement = document.querySelector('.sources') as HTMLElement;
            categoryElement.append(categoryFragment);
            categoryElement.addEventListener('click', (e) => {
                let target: HTMLElement = e.target as HTMLElement;
                const categoryContainer = e.currentTarget as HTMLElement;
                while (target !== categoryContainer) {
                    if (target !== null) {
                        if (target.classList.contains('source__item')) {
                            const sourceId = target.getAttribute('data-source-id');
                            if (sourceId !== null) {
                                if (categoryContainer.getAttribute('data-source') !== sourceId) {
                                    categoryContainer.setAttribute('data-source', sourceId);
                                    const tabs = categoryContainer.querySelectorAll('.tab');
                                    tabs.forEach((tab) => {
                                        if (tab.classList.contains('tab-selected')) {
                                            tab.classList.remove('tab-selected');
                                        }
                                    });
                                    target.classList.add('tab-selected');
                                    const sources = sourcesElement.querySelectorAll('.source__item');
                                    sources.forEach((source) => {
                                        if (
                                            source.getAttribute('data-source-category') ===
                                                target.getAttribute('data-source-id') ||
                                            target.getAttribute('data-source-id') === 'all'
                                        ) {
                                            source.classList.remove('hidden');
                                        } else {
                                            source.classList.add('hidden');
                                        }
                                    });
                                }
                                return;
                            }
                        }
                    }
                    target = target.parentNode as HTMLElement;
                }
            });
            sourcesElement.append(fragment);
        };
    }
}

export default Sources;
