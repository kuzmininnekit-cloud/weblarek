import './scss/styles.scss';
import { Api } from './components/base/Api';
import { EventEmitter } from './components/base/Events';
import { WebLarekApi } from './components/api/WebLarekApi';
import { ProductCatalog } from './components/Models/ProductCatalog';
import { Basket } from './components/Models/Basket';
import { Buyer } from './components/Models/Buyer';
import { Header } from './components/View/Header';
import { Gallery } from './components/View/Gallery';
import { Modal } from './components/View/Modal';
import { CatalogCard } from './components/View/CatalogCard';
import { PreviewCard } from './components/View/PreviewCard';
import { BasketCard } from './components/View/BasketCard';
import { BasketView } from './components/View/BasketView';
import { OrderForm } from './components/View/OrderForm';
import { ContactsForm } from './components/View/ContactsForm';
import { Success } from './components/View/Success';
import type { IBuyer, IProduct, TProductEvent, IForm } from './types';
import { API_URL, CDN_URL } from './utils/constants';
import { cloneTemplate, ensureElement } from './utils/utils';

const events = new EventEmitter();
const shopApi = new WebLarekApi(new Api(API_URL));
const catalog = new ProductCatalog(events);
const basket = new Basket(events);
const buyer = new Buyer(events);

const header = new Header(ensureElement('.header'), events);
const gallery = new Gallery(ensureElement('.gallery'));
const modal = new Modal(ensureElement('#modal-container'), events);
const catalogTemplate = ensureElement<HTMLTemplateElement>('#card-catalog');
const basketTemplate = ensureElement<HTMLTemplateElement>('#card-basket');
const preview = new PreviewCard(cloneTemplate('#card-preview'), events);
const basketView = new BasketView(cloneTemplate('#basket'), events);
const orderForm = new OrderForm(cloneTemplate<HTMLFormElement>('#order'), events);
const contactsForm = new ContactsForm(cloneTemplate<HTMLFormElement>('#contacts'), events);
const success = new Success(cloneTemplate('#success'), events);
let submitting = false;

function openModal(content: HTMLElement): void {
    modal.render({ content });
    modal.open();
}

function closeModal(): void {
    if (catalog.getSelectedProduct()) {
        catalog.setSelectedProduct(null);
    } else {
        modal.close();
    }
}

function prepareCardData({ id, title, price, image, category }: IProduct) {
    return { id, title, price, image: CDN_URL + image, category };
}

events.on('catalog:changed', () => {
    const items = catalog.getProducts().map(product => {
        const card = new CatalogCard(cloneTemplate(catalogTemplate), events);
        return card.render(prepareCardData(product));
    });
    gallery.render({ items });
});

events.on<TProductEvent>('card:select', ({ id }) => {
    const product = catalog.getProductById(id);
    if (product && !submitting) catalog.setSelectedProduct(product);
});

events.on('product:selected', () => {
    const product = catalog.getSelectedProduct();
    if (!product) {
        modal.close();
        return;
    }

    const action = product.price === null ? 'unavailable'
        : basket.hasItem(product.id) ? 'remove' : 'buy';
    openModal(preview.render({ ...prepareCardData(product), description: product.description, action }));
});

events.on<TProductEvent>('preview:action', ({ id }) => {
    const product = catalog.getSelectedProduct();
    if (!product || product.id !== id || product.price === null || submitting) return;

    if (basket.hasItem(id)) {
        basket.removeItem(product);
    } else {
        basket.addItem(product);
    }
    catalog.setSelectedProduct(null);
});

events.on('basket:changed', () => {
    header.render({ counter: basket.getCount() });
    const items = basket.getItems().map(({ id, title, price }, index) => {
        const row = new BasketCard(cloneTemplate(basketTemplate), events);
        return row.render({ id, title, price, index: index + 1 });
    });
    basketView.render({ items, total: basket.getTotal() });
});

events.on('basket:open', () => openModal(basketView.render()));

events.on<TProductEvent>('basket:remove', ({ id }) => {
    const product = catalog.getProductById(id);
    if (product && !submitting) basket.removeItem(product);
});

function buildFormState(...messages: (string | undefined)[]): IForm {
    const errors = messages.filter((message): message is string => Boolean(message));
    return { errors, valid: errors.length === 0 };
}

events.on('order:open', () => {
    if (!basket.getCount() || submitting) return;
    const { payment, address } = buyer.getData();
    const errors = buyer.validate();
    openModal(orderForm.render({ payment, address, ...buildFormState(errors.payment, errors.address) }));
});

events.on<Partial<IBuyer>>('buyer:change', data => buyer.setData(data));

events.on('buyer:changed', () => {
    const errors = buyer.validate();
    orderForm.render({ payment: buyer.getData().payment, ...buildFormState(errors.payment, errors.address) });
    contactsForm.render(buildFormState(errors.email, errors.phone));
});

function openContacts(message?: string): void {
    const { email, phone } = buyer.getData();
    const errors = buyer.validate();
    const state = buildFormState(errors.email, errors.phone);
    if (message) state.errors.push(message);
    openModal(contactsForm.render({ email, phone, ...state }));
}

events.on('order:submit', () => {
    const errors = buyer.validate();
    if (!errors.payment && !errors.address && basket.getCount()) openContacts();
});

events.on('contacts:submit', async () => {
    const data = buyer.getData();
    if (submitting || !data.payment || !basket.getCount() || Object.keys(buyer.validate()).length) return;

    submitting = true;
    try {
        const result = await shopApi.createOrder({
            ...data,
            payment: data.payment,
            items: basket.getItems().map(product => product.id),
            total: basket.getTotal(),
        });
        basket.clear();
        buyer.clear();
        openModal(success.render({ total: result.total }));
    } catch (error) {
        console.error('Не удалось оформить заказ', error);
        openContacts('Не удалось оформить заказ. Попробуйте ещё раз.');
    } finally {
        submitting = false;
    }
});

events.on('modal:close', closeModal);
events.on('success:close', closeModal);

shopApi.getProducts()
    .then(({ items }) => catalog.setProducts(items))
    .catch(error => console.error('Не удалось загрузить каталог', error));
