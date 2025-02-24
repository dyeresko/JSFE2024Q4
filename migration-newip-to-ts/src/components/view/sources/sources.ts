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

            data.forEach((item: Source) => {
                const sourceClone: DocumentFragment = sourceItemTemp.content.cloneNode(true) as DocumentFragment;
                if (sourceClone !== null) {
                    const sourceItemName: HTMLElement = sourceClone.querySelector('.source__item-name') as HTMLElement;
                    sourceItemName.textContent = item.name;
                    const sourceItem: HTMLElement = sourceClone.querySelector('.source__item') as HTMLElement;
                    sourceItem.setAttribute('data-source-id', item.id);

                    fragment.append(sourceClone);
                }
            });
            const sourcesElement: HTMLElement = document.querySelector('.sources') as HTMLElement;
            sourcesElement.append(fragment);
        };
    }
}

export default Sources;
