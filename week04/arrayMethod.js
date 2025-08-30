// เขียนโค้ดให้คืนค่าเป็น object ที่บอกจำนวนครั้งที่คำปรากฏ เช่น { apple: 3, banana: 2, orange: 1 }

const words = ["apple", "banana", "apple", "orange", "banana", "apple"];

function wordsCount(arr) {
    const wordsObj = {}
    arr.forEach((element) => {
        if (!Object.keys(wordsObj).includes(element)) {
            wordsObj[element] = 1;
        } else {
            wordsObj[element] += 1;

        }
    });
    return wordsObj
}

console.log(wordsCount(words));


const cart = [
    { name: "Keyboard", price: 1200 },
    { name: "Mouse", price: 600 },
    { name: "Monitor", price: 4500 }
];

// ใช้ method ที่เหมาะสมเพื่อหาผลรวมราคาสินค้าทั้งหมด
const totalPrice = cart.reduce((total, item) => total += item.price, 0)
console.log("Total price : " + totalPrice)

// ใช้ method ที่เหมาะสมเพื่อคืนค่า array ของสินค้า price > 1000
const moreOneThousand = cart.filter(({price}) => price > 1000)
console.log(moreOneThousand)

// ใช้ method ที่เหมาะสมเพื่อเรียงลำดับสินค้าใน cart ตาม price

const sortCart = cart.sort((a, b) => a.price - b.price)
console.log(sortCart);
console.log(cart);

// sort method มีผลกับcontent ที่อยู่ใน Array
