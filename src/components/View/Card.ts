import { Component } from '../base/Component';
import type { ICard } from '../../types';
import { categoryMap } from '../../utils/constants';
import { ensureElement } from '../../utils/utils';

export abstract class Card<T> extends Component<ICard & T> {
    private readonly titleElement: HTMLElement;
    private readonly priceElement: HTMLElement;

    private readonly categoryElement: HTMLElement | null;
    private readonly imageElement: HTMLImageElement | null;

    protected constructor(container: HTMLElement) {
        super(container);
        this.titleElement = ensureElement('.card__title', container);
        this.priceElement = ensureElement('.card__price', container);
        this.categoryElement = container.querySelector('.card__category');
        this.imageElement = container.querySelector('.card__image');
    }

    set id(value: string) {
        this.container.dataset.id = value;
    }

    set title(value: string) {
        this.titleElement.textContent = value;
        if (this.imageElement) this.imageElement.alt = value;
    }

    set category(value: string) {
        if (!this.categoryElement) return;
        this.categoryElement.textContent = value;
        this.categoryElement.classList.remove(...Object.values(categoryMap));
        const modifier = categoryMap[value as keyof typeof categoryMap] ?? categoryMap['другое'];
        this.categoryElement.classList.add(modifier);
    }

    set image(value: string) {
        if (this.imageElement) this.setImage(this.imageElement, value, this.titleElement.textContent ?? '');
    }

    set price(value: number | null) {
        this.priceElement.textContent = value === null ? 'Бесценно' : `${value} синапсов`;
    }
}
