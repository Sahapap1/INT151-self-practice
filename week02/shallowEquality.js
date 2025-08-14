function shallowEquality(obj1, obj2) {
    const keys1 = Object.keys(obj1)    
    const keys2 = Object.keys(obj2)

    if (keys1.length !== keys2.length) {
        return false
    }

    for (let key of keys1) {
        if (obj1[key] !== obj2[key]) {
            return false
        }
    }
    return true
}

let book1 = {
    isbn: 123456789,
    title: "JavaScript",
}

let book2 = {
    acd: 123456789,
    title: "JavaScript",
}

console.log("shallow equality: " + shallowEquality(book1, book2));
