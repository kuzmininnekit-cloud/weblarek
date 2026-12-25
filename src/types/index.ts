export type ApiPostMethods = 'POST' | 'PUT' | 'DELETE';

export interface IProduct {
    id: string;
    description: string;
    image: string;
    title: string;
    category: string;
    price: number | null;
}

export type TPayment = 'card' | 'cash';

export interface IBuyer {
    payment: TPayment | null;
    email: string;
    phone: string;
    address: string;
}

export type TBuyerErrors = Partial<Record<keyof IBuyer, string>>;

export interface IProductList {
    total: number;
    items: IProduct[];
}

export interface IOrder extends IBuyer {
    payment: TPayment;
    items: IProduct['id'][];
    total: number;
}

export interface IOrderResult {
    id: string;
    total: number;
}

export interface IApi {
    get<T extends object>(uri: string): Promise<T>;
    post<T extends object>(uri: string, data: object, method?: ApiPostMethods): Promise<T>;
}

export type ICard = Pick<IProduct, 'id' | 'title' | 'price'>;
export type IImageCard = Pick<IProduct, 'category' | 'image'>;
export type TProductEvent = Pick<IProduct, 'id'>;

export interface IPreviewCard extends IImageCard {
    description: string;
    action: 'buy' | 'remove' | 'unavailable';
}

export interface IBasketView {
    items: HTMLElement[];
    total: number;
}

export interface IForm {
    valid: boolean;
    errors: string[];
}
