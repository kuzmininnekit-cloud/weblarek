import type { IBuyer, TBuyerErrors } from '../../types';

export class Buyer {
    private data: Partial<IBuyer> = {};

    setData(data: Partial<IBuyer>): void {
        this.data = { ...this.data, ...data };
    }

    getData(): Partial<IBuyer> {
        return { ...this.data };
    }

    clear(): void {
        this.data = {};
    }

    validate(): TBuyerErrors {
        const errors: TBuyerErrors = {};
        const { payment, address, email, phone } = this.data;

        if (payment !== 'card' && payment !== 'cash') {
            errors.payment = 'Выберите способ оплаты';
        }
        if (!address?.trim()) errors.address = 'Укажите адрес доставки';
        if (!email?.trim()) errors.email = 'Укажите электронную почту';
        if (!phone?.trim()) errors.phone = 'Укажите телефон';

        return errors;
    }
}
