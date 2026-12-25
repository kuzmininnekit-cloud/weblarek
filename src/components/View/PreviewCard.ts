import type { IEvents } from '../base/Events';
import { ensureElement } from '../../utils/utils';
import { Card } from './Card';
import type { IPreviewCard } from '../../types';

const actionLabels = {
    buy: 'Купить',
    remove: 'Удалить из корзины',
    unavailable: 'Недоступно',
};

export class PreviewCard extends Card<IPreviewCard> {
    private readonly text: HTMLElement;
    private readonly button: HTMLButtonElement;

    constructor(container: HTMLElement, events: IEvents) {
        super(container);
        this.text = ensureElement('.card__text', container);
        this.button = ensureElement<HTMLButtonElement>('.card__button', container);
        this.button.addEventListener('click', () => {
            events.emit('preview:action', { id: container.dataset.id });
        });
    }

    set description(value: string) {
        this.text.textContent = value;
    }

    set action(value: IPreviewCard['action']) {
        this.button.textContent = actionLabels[value];
        this.button.disabled = value === 'unavailable';
    }
}
