import type { IBuyer, TBuyerErrors } from '../../types';

const initialData: IBuyer = { payment: null, address: '', email: '', phone: '' };

export class Buyer {
    private data: IBuyer = { ...initialData };

    setData(data: Partial<IBuyer>): void {
        if (data.payment !== undefined) this.data.payment = data.payment;
        if (data.address !== undefined) this.data.address = data.address;
        if (data.email !== undefined) this.data.email = data.email;
        if (data.phone !== undefined) this.data.phone = data.phone;
    }

    getData(): IBuyer {
        return { ...this.data };
    }

    clear(): void {
        this.data = { ...initialData };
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
