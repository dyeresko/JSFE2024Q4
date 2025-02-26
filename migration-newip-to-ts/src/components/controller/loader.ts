import {
    ArticleResponse,
    EverythingRequestParams,
    GetRespFunction,
    SourceResponse,
    LoadFunction,
    ErrorHandler,
    makeUrlFunction,
    ILoader,
} from '../../types/index';

class Loader implements ILoader {
    public readonly load: LoadFunction<ArticleResponse | SourceResponse>;
    public readonly errorHandler: ErrorHandler;
    public readonly makeUrl: makeUrlFunction;
    private readonly baseLink: string;
    private readonly options: EverythingRequestParams;

    constructor(baseLink: string, options: EverythingRequestParams) {
        this.baseLink = baseLink;
        this.options = options;
        this.makeUrl = (options, endpoint) => {
            const urlOptions = { ...this.options, ...options };
            let url = `${this.baseLink}${endpoint}?`;

            Object.keys(urlOptions).forEach((key) => {
                url += `${key}=${urlOptions[key as keyof EverythingRequestParams]}&`;
            });

            return url.slice(0, -1);
        };
        this.load = (method, endpoint, callback, options = {}) => {
            fetch(this.makeUrl(options, endpoint), { method })
                .then(this.errorHandler)
                .then((res) => res.json())
                .then((data: ArticleResponse | SourceResponse) => {
                    callback(data);
                })
                .catch((err: Response) => console.error(err));
        };
        this.errorHandler = (res: Response) => {
            if (!res.ok) {
                if (res.status === 401 || res.status === 404)
                    console.log(`Sorry, but there is ${res.status} error: ${res.statusText}`);
                throw Error(res.statusText);
            }
            return res;
        };
    }
    public getResp: GetRespFunction<ArticleResponse | SourceResponse> = (
        { endpoint, options = {} },
        callback = () => {
            console.error('No callback for GET response');
        }
    ) => {
        this.load('GET', endpoint, callback, options);
    };
}

export default Loader;
