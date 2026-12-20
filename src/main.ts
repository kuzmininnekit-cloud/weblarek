import './scss/styles.scss';
import { Api } from './components/base/Api';
import { WebLarekApi } from './components/api/WebLarekApi';
import { API_URL } from './utils/constants';
import { ProductCatalog } from './components/Models/ProductCatalog';
import { Basket } from './components/Models/Basket';
import { Buyer } from './components/Models/Buyer';
import { apiProducts } from './utils/data';

if (import.meta.env.DEV) {
    const testCatalog = new ProductCatalog();
    const basket = new Basket();
    const buyer = new Buyer();
    const [first, second, unavailable] = apiProducts.items;

    console.group('Каталог');
    testCatalog.setProducts(apiProducts.items);
    console.log('Все товары', testCatalog.getProducts());
    console.log('Поиск по ID первого товара', testCatalog.getProductById(first.id));
    console.log('Поиск неизвестного ID', testCatalog.getProductById('missing'));
    testCatalog.setSelectedProduct(second);
    console.log('Выбран второй товар', testCatalog.getSelectedProduct());
    testCatalog.setSelectedProduct(null);
    console.log('Выбор сброшен', testCatalog.getSelectedProduct());
    console.groupEnd();

    console.group('Корзина');
    basket.addItem(first);
    basket.addItem(second);
    console.log('Добавлены два товара', basket.getItems());
    basket.addItem(first);
    basket.addItem(unavailable);
    console.log('Количество после попытки добавить дубликат и товар без цены', basket.getCount());
    console.log('Общая стоимость', basket.getTotal());
    console.log('Первый товар в корзине', basket.hasItem(first.id));
    basket.removeItem(first);
    console.log('Первый товар в корзине после удаления', basket.hasItem(first.id));
    console.log('Оставшиеся товары', basket.getItems());
    basket.clear();
    console.log('После очистки — товары, количество и сумма', basket.getItems(), basket.getCount(), basket.getTotal());
    console.groupEnd();

    console.group('Покупатель');
    console.log('Ошибки пустой формы', buyer.validate());
    buyer.setData({ payment: 'card', address: 'ул. Ленина, 10' });
    console.log('Данные первого шага', buyer.getData());
    console.log('Осталось заполнить контакты', buyer.validate());
    buyer.setData({ phone: '+79991234567', email: '   ' });
    console.log('Почта из пробелов', buyer.validate());
    buyer.setData({ email: 'buyer@example.com' });
    console.log('Все данные после обновления почты', buyer.getData());
    console.log('Ошибки заполненной формы', buyer.validate());
    buyer.clear();
    console.log('Данные после очистки', buyer.getData());
    console.groupEnd();
}

const catalog = new ProductCatalog();
const shopApi = new WebLarekApi(new Api(API_URL));

shopApi.getProducts()
    .then(({ items }) => {
        catalog.setProducts(items);
        console.log('Каталог с сервера', catalog.getProducts());
    })
    .catch(error => console.error('Не удалось загрузить каталог', error));
