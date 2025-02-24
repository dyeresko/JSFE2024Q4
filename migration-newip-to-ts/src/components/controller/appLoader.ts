import Loader from './loader';

class AppLoader extends Loader {
    constructor() {
        console.log(process.env.API_URL);
        console.log(process.env.API_KEY);
        super(process.env.API_URL ?? 'https://rss-news-api.onrender.com/mocks/', {
            apiKey: process.env.API_KEY ?? 'null',
        });
    }
}

export default AppLoader;
