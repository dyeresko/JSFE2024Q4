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
export interface BaseResponse<T> {
    status: Status;
    array: T[];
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

export type SourceResponse = BaseResponse<Source>;

export type ArticleParams = ArticlePartialRequestParams & Pick<SourceRequestParams, 'apiKey' | 'category' | 'country'>;

export type articleParams = BaseResponse<Article> & { totalResults: number };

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

export type EverythingResponse = BaseResponse<Article> & { totalResults: number };
