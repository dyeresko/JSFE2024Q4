import { ArticleResponse, SourceResponse } from '../../types/index';
import AppController from '../controller/controller';
import { AppView } from '../view/appView';

class App {
    private readonly controller: AppController;
    private readonly view: AppView;
    constructor() {
        this.controller = new AppController();
        this.view = new AppView();
    }

    public start() {
        const sources = document.querySelector('.sources');
        if (sources !== null) {
            sources.addEventListener('click', (e) =>
                this.controller.getNews(e, (data) => this.view.drawNews(data as ArticleResponse))
            );
            this.controller.getSources((data) => {
                this.view.drawSources(data as SourceResponse);
            });
        }
    }
}

export default App;
