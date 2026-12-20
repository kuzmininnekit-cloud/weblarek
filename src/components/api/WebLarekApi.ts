import type { IApi, IOrder, IOrderResult, IProductList } from '../../types';

export class WebLarekApi {
    private readonly api: IApi;

    constructor(api: IApi) {
        this.api = api;
    }

    getProducts(): Promise<IProductList> {
        return this.api.get<IProductList>('/product/');
    }

    createOrder(order: IOrder): Promise<IOrderResult> {
        return this.api.post<IOrderResult>('/order/', order);
    }
}
