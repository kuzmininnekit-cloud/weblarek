import type { IBuyer, TBuyerErrors } from '../../types';
import type { IEvents } from '../base/Events';

const initialData: IBuyer = { payment: null, address: '', email: '', phone: '' };

export class Buyer {
    private data: IBuyer = { ...initialData };

    constructor(private readonly events: IEvents) {}

    setData(data: Partial<IBuyer>): void {
        const fields = Object.keys(initialData) as (keyof IBuyer)[];
        if (!fields.some(key => data[key] !== undefined && data[key] !== this.data[key])) return;

        if (data.payment !== undefined) this.data.payment = data.payment;
        if (data.address !== undefined) this.data.address = data.address;
        if (data.email !== undefined) this.data.email = data.email;
        if (data.phone !== undefined) this.data.phone = data.phone;
        this.events.emit('buyer:changed');
    }

    getData(): IBuyer {
        return { ...this.data };
    }

    clear(): void {
        this.setData(initialData);
    }

    validate(): TBuyerErrors {
        const errors: TBuyerErrors = {};
        const { payment, address, email, phone } = this.data;

        if (payment !== 'card' && payment !== 'cash') {
            errors.payment = 'Выберите способ оплаты';
        }
        if (!address.trim()) errors.address = 'Укажите адрес доставки';
        if (!email.trim()) errors.email = 'Укажите электронную почту';
        if (!phone.trim()) errors.phone = 'Укажите телефон';

        return errors;
    }
}
