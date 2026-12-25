import type { IEvents } from '../base/Events';
import { ensureElement } from '../../utils/utils';
import type { IBuyer } from '../../types';
import { Form } from './Form';

export class ContactsForm extends Form<Pick<IBuyer, 'email' | 'phone'>> {
    private readonly emailInput: HTMLInputElement;
    private readonly phoneInput: HTMLInputElement;

    constructor(container: HTMLFormElement, events: IEvents) {
        super(container, events);
        this.emailInput = ensureElement<HTMLInputElement>('[name="email"]', container);
        this.phoneInput = ensureElement<HTMLInputElement>('[name="phone"]', container);
    }

    set email(value: string) {
        this.emailInput.value = value;
    }

    set phone(value: string) {
        this.phoneInput.value = value;
    }
}
