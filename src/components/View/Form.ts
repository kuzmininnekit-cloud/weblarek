import { Component } from '../base/Component';
import type { IEvents } from '../base/Events';
import { ensureElement } from '../../utils/utils';
import type { IForm } from '../../types';

export abstract class Form<T> extends Component<IForm & T> {
    private readonly submitButton: HTMLButtonElement;
    private readonly errorElement: HTMLElement;

    protected constructor(container: HTMLFormElement, events: IEvents) {
        super(container);
        this.submitButton = ensureElement<HTMLButtonElement>('[type="submit"]', container);
        this.errorElement = ensureElement('.form__errors', container);
        container.addEventListener('input', ({ target }) => {
            if (target instanceof HTMLInputElement) {
                events.emit('buyer:change', { [target.name]: target.value });
            }
        });
        container.addEventListener('submit', (event) => {
            event.preventDefault();
            events.emit(`${container.name}:submit`);
        });
    }

    set valid(value: boolean) {
        this.submitButton.disabled = !value;
    }

    set errors(value: string[]) {
        this.errorElement.textContent = value.join('. ');
    }
}
