import type { IEvents } from '../base/Events';
import { ensureElement } from '../../utils/utils';
import { Card } from './Card';

export class BasketCard extends Card<{ index: number }> {
    private readonly indexElement: HTMLElement;
    private readonly deleteButton: HTMLButtonElement;

    constructor(container: HTMLElement, events: IEvents) {
        super(container);
        this.indexElement = ensureElement('.basket__item-index', container);
        this.deleteButton = ensureElement<HTMLButtonElement>('.basket__item-delete', container);
        this.deleteButton.addEventListener('click', () => {
            events.emit('basket:remove', { id: container.dataset.id });
        });
    }

    set index(value: number) {
        this.indexElement.textContent = String(value);
    }
}
