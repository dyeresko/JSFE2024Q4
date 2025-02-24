import { ArticleResponse, DrawFunction, SourceResponse } from '../../types/index';
import News from './news/news';
import Sources from './sources/sources';

export class AppView {
    private readonly news: News;
    private readonly sources: Sources;
    public drawNews: DrawFunction<ArticleResponse>;
    public drawSources: DrawFunction<SourceResponse>;
    constructor() {
        this.news = new News();
        this.sources = new Sources();
        this.drawNews = (data: ArticleResponse) => {
            const values = data?.articles ? data?.articles : [];
            this.news.draw(values);
        };
        this.drawSources = (data: SourceResponse) => {
            console.log(data);
            const values = data?.sources ? data?.sources : [];
            this.sources.draw(values);
        };
    }
}

export default AppView;
