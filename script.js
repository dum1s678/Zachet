const listCatalog = document.getElementById('listCatalog');
const category = document.getElementById('category');
const inStock = document.getElementById('inStock');
const showName = document.getElementById('showName');
const listNames = document.getElementById('listNames');
const codeInput = document.getElementById('codeInput');
const findButton = document.getElementById('findButton');
const searchResult = document.getElementById('searchResult');

const items = [
    {name: 'Процессор', code: 'I-15', category: 'Комплектующие', available: true, description: 'Просчитывает физику'},
    {name: 'Материнская плата', code: 'I-16', category: 'Комплектующие', available: false, description: 'Является платформой для комплектующих'},
    {name: 'Видеокарта', code: 'I-17', category: 'Комплектующие', available: true, description: 'Отрисовывает графику'},
    {name: 'Клавиатура', code: 'E-35', category: 'Периферия', available: false, description: 'Вводит текст и команды'},
    {name: 'Мышка', code: 'E-36', category: 'Периферия', available: true, description: 'Управляет курсором на экране'}
];


function getFiltered() {
    return items.filter((el) => {
        const byCategory = category.value === '' || el.category === category.value;
        const byStock = !inStock.checked || el.available;
        return byCategory && byStock;
    });
}


function render() {
    listCatalog.innerHTML = '';
    const filtered = getFiltered();

    if (filtered.length === 0) {
        listCatalog.append('Оборудование не найдено');
        return;
    }

    filtered.forEach((el) => {
        const li = document.createElement('li');
        const status = el.available ? 'В наличии' : 'Выдано';
        li.append(`${el.name}, код: ${el.code}, категория: ${el.category}, статус: ${status}`);
        listCatalog.append(li);
    });
}


function renderNames() {
    listNames.innerHTML = '';
    const filtered = getFiltered();

    if (filtered.length === 0) {
        listNames.append('Оборудование не найдено');
        return;
    }

    const names = filtered.map((el) => el.name);
    listNames.append(names.join(', '));
}


category.addEventListener('change', render);
inStock.addEventListener('change', render);

showName.addEventListener('click', renderNames);

findButton.addEventListener('click', () => {
    const query = codeInput.value.trim().toLowerCase();
    const found = items.find((el) => el.code.toLowerCase() === query);

    if (found) {
        searchResult.append(`${found.name} - ${found.description}`);
    } else {
        searchResult.append('Предмет с таким кодом не найден');
    }
});

render();
