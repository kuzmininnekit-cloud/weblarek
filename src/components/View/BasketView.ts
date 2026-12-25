import { Component } from '../base/Component';
import type { IEvents } from '../base/Events';
import { ensureElement } from '../../utils/utils';
import type { IBasketView } from '../../types';

export class BasketView extends Component<IBasketView> {
    private readonly list: HTMLElement;
    private readonly price: HTMLElement;
    private readonly orderButton: HTMLButtonElement;

    constructor(container: HTMLElement, events: IEvents) {
        super(container);
        this.list = ensureElement('.basket__list', container);
        this.price = ensureElement('.basket__price', container);
        this.orderButton = ensureElement<HTMLButtonElement>('.basket__button', container);
        this.orderButton.addEventListener('click', () => events.emit('order:open'));
        this.items = [];
    }

    set items(value: HTMLElement[]) {
        this.list.replaceChildren(...value);
        this.orderButton.disabled = value.length === 0;
    }

    set total(value: number) {
        this.price.textContent = `${value} синапсов`;
    }
}
