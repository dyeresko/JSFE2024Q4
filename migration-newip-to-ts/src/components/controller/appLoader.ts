import { ILoader } from '../../types/index';
import Loader from './loader';

class AppLoader extends Loader implements ILoader {
    constructor() {
        super(process.env.API_URL ?? 'https://rss-news-api.onrender.com/mocks/', {
            apiKey: process.env.API_KEY ?? 'null',
        });
    }
}

export default AppLoader;
