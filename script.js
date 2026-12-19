const listCatalog = document.getElementById('listCatalog') 
const category = document.getElementById('category')
const inStock = document.getElementById('inStock')
const showName = document.getElementById('showName')
const listNames = document.getElementById('listNames')

const items = [
    {name: 'Процессор', code: 'I-15', category: 'Комплектующие', available: true, description: 'Просчитывает физику'},
    {name: 'Материнская плата', code: 'I-16', category: 'Комплектующие', available: false, description: 'Является платформой для комплектующих'},
    {name: 'Видеокарта', code: 'I-17', category: 'Комплектующие', available: true, description: 'Отрисовывает графику'},
    {name: 'Клавиатура', code: 'E-35', category: 'Перифирия', available: false, description: 'Просчитывает физику'},
    {name: 'Мышка', code: 'E-36', category: 'Перифирия', available: true, description: 'Просчитывает физику'}
]

function Render() {
    listCatalog.innerHTML = ''
    listNames.innerHTML = ''
    const filtered = items.filter((el) => {
        return el.category === category.value || category.value === '' || el.available === inStock.checked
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
    const names = filtered.map((el) => {
        return el.name
    })
    listNames.append(`${names}, `)

}

category.addEventListener('change', () => {
    Render()
})

inStock.addEventListener('change', () => {
    Render()
})

showName.addEventListener('click', () => {
    Render()
})

Render()