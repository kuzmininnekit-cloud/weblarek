import type { IEvents } from '../base/Events';
import { ensureElement } from '../../utils/utils';
import type { IBuyer, TPayment } from '../../types';
import { Form } from './Form';

export class OrderForm extends Form<Pick<IBuyer, 'payment' | 'address'>> {
    private readonly addressInput: HTMLInputElement;
    private readonly cardButton: HTMLButtonElement;
    private readonly cashButton: HTMLButtonElement;

    constructor(container: HTMLFormElement, events: IEvents) {
        super(container, events);
        this.addressInput = ensureElement<HTMLInputElement>('[name="address"]', container);
        this.cardButton = ensureElement<HTMLButtonElement>('[name="card"]', container);
        this.cashButton = ensureElement<HTMLButtonElement>('[name="cash"]', container);
        this.cardButton.addEventListener('click', () => events.emit('buyer:change', { payment: 'card' }));
        this.cashButton.addEventListener('click', () => events.emit('buyer:change', { payment: 'cash' }));
    }

    set address(value: string) {
        this.addressInput.value = value;
    }

    set payment(value: TPayment | null) {
        this.cardButton.classList.toggle('button_alt-active', value === 'card');
        this.cashButton.classList.toggle('button_alt-active', value === 'cash');
    }
}
