
products = [
    { id: 1, name: "Keyboard", price: 1200 },
    { id: 2, name: "Mouse", price: 600 },
    { id: 3, name: "Monitor", price: 4500 },
    { id: 4, name: "Headset", price: 1500 },
    { id: 5, name: "Webcam", price: 2000 }
]

function findProductById(id) {
    if (!id || id < 0) return "Invalid parameter id must be positive integer"
    for (item of products) {
        for (keys of Object.keys(item)) {
            if (keys === 'id' && item[keys] === id) return item
        }
    }
}

function getTotalPrice(productsParam) {
    if (productsParam.length === 0) return "There is nothing in Array"
    let total = 0
    for (item of productsParam) {
        const { price } = item
        total += price
    }
    return total
}


// console.log(findProductById(1))
console.log(getTotalPrice(products))

module.exports = { products, findProductById, getTotalPrice };