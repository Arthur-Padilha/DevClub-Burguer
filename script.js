const list = document.querySelector("ul")
const buttonShowAll = document.querySelector(".show-all")
const buttonDiscont = document.querySelector(".discont-all")
const buttonSumAll = document.querySelector(".sum-all")
const buttonFilter = document.querySelector(".filter-vegan")

buttonShowAll.addEventListener("click", () => showAll(menuOptions))
buttonDiscont.addEventListener("click", applyDicont)
buttonSumAll.addEventListener("click", sumAll)
buttonFilter.addEventListener("click", filterAll)

function showAll(productsArray) {
    myLi = ""
    productsArray.forEach((product) => {
        myLi += `
            <li>
                <img src=${product.src}>
                <p>${product.name}</p>
                <p>${formatCurrency (product.price)}</p>
            </li>
        `
    })
    list.innerHTML = myLi

}



function applyDicont() {

    const addDiscont = menuOptions.map((product) => ({
        ...product,
        price: product.price * 0.9,
    }))
    showAll(addDiscont)
}


function sumAll() {
    const valueSum = menuOptions.reduce((acc, atual) => {
        return acc + atual.price
    }, 0)

    myLi = valueSum
    list.innerHTML = `
<li>
A soma dos itens do menu é ${formatCurrency (valueSum)} 
</li>
`
}

function filterAll() {
    const filterJustVegan = menuOptions.filter ((product) => product.vegan)
    showAll(filterJustVegan)
}

function formatCurrency(value) {
    return value.toLocaleString("pt-br", {
    style: "currency",
    currency: "BRL"
    })
}