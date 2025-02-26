import { ArticleResponse, DrawFunction, IAppController, SourceResponse } from '../../types/index';
import AppLoader from './appLoader';

class AppController extends AppLoader implements IAppController {
    public getSources(callback: DrawFunction<SourceResponse | ArticleResponse>) {
        this.getResp(
            {
                endpoint: 'sources',
            },
            callback
        );
    }

    public getNews(e: Event, callback: DrawFunction<SourceResponse | ArticleResponse>) {
        let target = e.target as HTMLElement;
        const newsContainer = e.currentTarget as HTMLElement;
        while (target !== newsContainer) {
            if (target !== null) {
                if (target.classList.contains('source__item')) {
                    const sourceId = target.getAttribute('data-source-id');
                    if (sourceId !== null) {
                        newsContainer.setAttribute('data-source', sourceId);
                        this.getResp(
                            {
                                endpoint: 'everything',
                                options: {
                                    sources: sourceId,
                                },
                            },
                            callback
                        );

                        return;
                    }
                }
            }

            target = target.parentNode as HTMLElement;
        }
    }
}

export default AppController;
