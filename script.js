const listCatalog = document.getElementById('listCatalog') 
const category = document.getElementById('category')
const inStock = document.getElementById('inStock')

const items = [
    {name: 'Процессор', code: 'I-15', category: 'Комплектующие', available: 'В наличии', description: 'Просчитывает физику'},
    {name: 'Материнская плата', code: 'I-16', category: 'Комплектующие', available: 'Выдано', description: 'Является платформой для комплектующих'},
    {name: 'Видеокарта', code: 'I-17', category: 'Комплектующие', available: 'В наличии', description: 'Отрисовывает графику'},
    {name: 'Клавиатура', code: 'E-35', category: 'Перифирия', available: 'Выдано', description: 'Просчитывает физику'},
    {name: 'Мышка', code: 'E-36', category: 'Перифирия', available: 'В наличии', description: 'Просчитывает физику'}
]

function Render() {
    listCatalog.innerHTML = ''
    const filtered = items.filter((el) => {
        return el.category === category.value || category.value === ''
    })
    
    if (filtered.length === 0) {
        listCatalog.append('Оборудование не найдено')
        return
    }
    
    filtered.forEach((el) => {
        const li = document.createElement('li')
        li.append(`${el.name} ${el.code} ${el.category} ${el.available}`)
        listCatalog.append(li)
    })
}

category.addEventListener('change', () => {
    Render()
})

inStock.addEventListener('change', () => {
    Render()
})


Render()