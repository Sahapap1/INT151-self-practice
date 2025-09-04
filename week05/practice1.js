// Write a function addProperty(obj, key, value) that adds a new
// property to an object and returns the updated object.

function addProperty(obj, key, value) {
    obj[key] = value
    return obj
}

console.log(addProperty({ name: 'John' }, 'age', 25))
console.log(addProperty({}, 'city', 'New York'))


// Write a function mergeObject(obj1, obj2) and return merges two objects.

function mergeObject(obj1, obj2) {
    return {...obj1, ...obj2}
}

console.log(mergeObject({ name: 'John', age: 25 }, { city: 'New York' }))
//{ name: 'John', age: 25, city: 'New York' }
console.log(mergeObject({ name: 'Jane' }, { age: 30, country: 'USA' }))
//{ name: 'Jane', age: 30, country: 'USA' }

// Write a function populateArray(length, value) that creates an array of
// given length and fills it with the specified value.

function populateArray(length, value) {
    return new Array(length).fill(value)
}

console.log(populateArray(3, 'a')); // ['a', 'a', 'a']
console.log(populateArray(5, 0)) // [0, 0, 0, 0, 0]