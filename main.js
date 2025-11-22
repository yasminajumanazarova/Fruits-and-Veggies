import { products } from "./products.js"

const searchInput = document.getElementById("search")
const categorySelect = document.getElementById("select")
const fromInput = document.getElementById("from")
const toInput = document.getElementById("to")
const resultDiv = document.getElementById("results")
const searchBtn = document.getElementById("searchBtn")

displayResult(products)
searchInput.addEventListener("input", search)
categorySelect.addEventListener("change", select)
searchBtn.addEventListener("click", (event) => {
    event.preventDefault()
    const fromVal = fromInput.value || 0
    const toVal = toInput.value || Infinity
    const filteredProducts = products.filter((product) => product.calories > fromVal && product.calories < toVal)

    console.log(filteredProducts)
    displayResult(filteredProducts)

})
function search() {
    const filteredProducts = products
        .filter((product) => product.name
            .toLowerCase()
            .startsWith(searchInput.value.toLowerCase()))
    displayResult(filteredProducts)
}

function select() {
    const filteredProducts = products.filter(
        (product) => product.category === categorySelect.value
    )
    displayResult(filteredProducts)
    if (categorySelect.value === "all") {
        displayResult(products)
    }
}

function displayResult(products) {
    resultDiv.innerHTML = products.map((product) => {
        return ` 
            <div class ="result" style="--color: ${product.color === "white" ? "black" : product.color}">
            <h2>${product.name} </h2>
            <p>Category : ${product.category}</p>
            <p>Calories : ${product.calories}</p>
            <p>Vitamins : ${product.vitamins}</p>
            <p>Color: ${product.color}</p>
            </div>`
    }).join("")
}