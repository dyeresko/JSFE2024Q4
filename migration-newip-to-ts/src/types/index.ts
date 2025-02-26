export enum Category {
    Business = 'business',
    Entertainment = 'entertainment',
    General = 'general',
    Health = 'health',
    Science = 'science',
    Sports = 'sports',
    Technology = 'technology',
}

export enum Status {
    Ok = 'ok',
    Error = 'error',
}

export type Language = 'ar' | 'de' | 'en' | 'es' | 'fr' | 'he' | 'it' | 'nl' | 'no' | 'pt' | 'ru' | 'sv' | 'ud' | 'zh';
export type Country =
    | 'ae'
    | 'ar'
    | 'at'
    | 'au'
    | 'be'
    | 'bg'
    | 'br'
    | 'ca'
    | 'ch'
    | 'cn'
    | 'co'
    | 'cu'
    | 'cz'
    | 'de'
    | 'eg'
    | 'fr'
    | 'gb'
    | 'gr'
    | 'hk'
    | 'hu'
    | 'id'
    | 'ie'
    | 'il'
    | 'in'
    | 'it'
    | 'jp'
    | 'kr'
    | 'lt'
    | 'lv'
    | 'ma'
    | 'mx'
    | 'my'
    | 'ng'
    | 'nl'
    | 'no'
    | 'nz'
    | 'ph'
    | 'pl'
    | 'pt'
    | 'ro'
    | 'rs'
    | 'ru'
    | 'sa'
    | 'se'
    | 'sg'
    | 'si'
    | 'sk'
    | 'th'
    | 'tr'
    | 'tw'
    | 'ua'
    | 'us'
    | 've'
    | 'za';

export interface Source {
    id: string;
    name: string;
    description: string;
    url: string;
    category: Category;
    language: Language;
    country: Country;
}

export interface SourceRequestParams {
    apiKey: string;
    category?: Category;
    language?: Language;
    country?: Country;
}
export interface SourceResponse {
    status: Status;
    sources: Source[];
}
export interface ArticlePartialRequestParams {
    sources?: string;
    q?: string;
    pageSize?: number;
    page?: number;
}

export interface Article {
    source: Pick<Source, 'id' | 'name'>;
    author: string;
    title: string;
    description: string;
    url: string;
    urlToImage: string;
    publishedAt: string;
    content: string;
}

export type ArticleParams = ArticlePartialRequestParams & Pick<SourceRequestParams, 'apiKey' | 'category' | 'country'>;

export type ArticleResponse = Omit<SourceResponse, 'sources'> & { totalResults: number; articles: Article[] };

type SearchField = 'title' | 'description' | 'content';
type SearchFields = `${SearchField}` | `${SearchField},${SearchField}` | `${SearchField},${SearchField},${SearchField}`;

type SortBy = 'relevancy' | 'popularity' | 'publishedAt';

export interface EverythingPartialRequestParams {
    q?: string;
    searchIn?: SearchFields[];
    sources?: string;
    domains?: string;
    excludeDomains?: string;
    from?: string;
    to?: string;
    sortBy?: SortBy;
    pageSize?: number;
    page?: number;
}
export type EverythingRequestParams = EverythingPartialRequestParams & Pick<SourceRequestParams, 'apiKey' | 'language'>;

export type DrawFunction<T> = (data: T) => void;
export type ErrorCallback = () => void;

export interface ResponseObject {
    endpoint: string;
    options?: Partial<EverythingRequestParams>;
}
export type GetRespFunction<T> = (obj: ResponseObject, callback: ErrorCallback | DrawFunction<T>) => void;

export type LoadFunction<T> = (
    method: string,
    endpoint: string,
    callback: ErrorCallback | DrawFunction<T>,
    options: Partial<EverythingRequestParams>
) => void;

export type ErrorHandler = (res: Response) => Response;

export type makeUrlFunction = (options: Partial<EverythingRequestParams>, endpoint: string) => string;

interface IModal {
    generateModal: (content: DocumentFragment) => void;
}

export class Modal implements IModal {
    private readonly overlay: HTMLElement;
    private readonly modal: HTMLElement;

    constructor() {
        this.overlay = document.createElement('div');
        this.modal = document.createElement('div');
    }

    public generateModal(content: DocumentFragment) {
        this.overlay.classList.add('overlay');
        this.modal.classList.add('modal');
        this.generateContent(content);
        this.structureDomElements();
        this.closeHandler();
        document.body.append(this.overlay);
    }
    private generateContent(content: DocumentFragment) {
        const spaced = document.createElement('div');
        spaced.classList.add('spaced');
        this.modal.append(content);
        this.modal.append(spaced);
    }
    private structureDomElements() {
        this.overlay.append(this.modal);
    }
    private closeHandler() {
        this.overlay.addEventListener('click', (e) => {
            const target = e.target as HTMLElement;
            if (target !== null) {
                if (target.classList.contains('overlay')) {
                    const overlayElement: HTMLElement = document.querySelector('.overlay') as HTMLElement;
                    overlayElement.remove();
                    document.documentElement.style.overflowY = 'visible';
                }
            }
        });
    }
}

export type CategoryButtonHandler = (element: HTMLElement) => void;

export interface ISources {
    draw: DrawFunction<Source[]>;
}

export interface INews {
    draw: DrawFunction<Article[]>;
}

export interface IAppView {
    drawNews: DrawFunction<ArticleResponse>;
    drawSources: DrawFunction<SourceResponse>;
}

export interface ILoader {
    readonly load: LoadFunction<ArticleResponse | SourceResponse>;
    readonly errorHandler: ErrorHandler;
    readonly makeUrl: makeUrlFunction;
    getResp: GetRespFunction<ArticleResponse | SourceResponse>;
}

export type GetSources = (callback: DrawFunction<SourceResponse | ArticleResponse>) => void;
export type GetNews = (e: Event, callback: DrawFunction<SourceResponse | ArticleResponse>) => void;
export interface IAppController {
    getSources: GetSources;
    getNews: GetNews;
}
export interface IApp {
    start: () => void;
}
