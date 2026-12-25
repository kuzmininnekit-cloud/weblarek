import { Component } from '../base/Component';
import type { IEvents } from '../base/Events';
import { ensureElement } from '../../utils/utils';

export class Header extends Component<{ counter: number }> {
    private readonly counterElement: HTMLElement;
    private readonly basketButton: HTMLButtonElement;

    constructor(container: HTMLElement, events: IEvents) {
        super(container);
        this.counterElement = ensureElement('.header__basket-counter', container);
        this.basketButton = ensureElement<HTMLButtonElement>('.header__basket', container);
        this.basketButton.addEventListener('click', () => events.emit('basket:open'));
    }

    set counter(value: number) {
        this.counterElement.textContent = String(value);
    }
}
