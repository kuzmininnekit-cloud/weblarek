import type { IEvents } from '../base/Events';
import { Card } from './Card';
import type { IImageCard } from '../../types';

export class CatalogCard extends Card<IImageCard> {
    constructor(container: HTMLElement, events: IEvents) {
        super(container);
        container.addEventListener('click', () => {
            events.emit('card:select', { id: container.dataset.id });
        });
    }
}
