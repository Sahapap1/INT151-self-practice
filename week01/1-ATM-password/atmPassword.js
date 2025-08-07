function atmPassword(cypherText) {
    let Password = ""
    const Numbers = []
    let Sum = 0
    let countChar = -1
    for (i in cypherText) {
        if (cypherText[i].match(/\d/)) {
            if (i - 1 == countChar) {
                Numbers[Numbers.length - 1] = (10 * Numbers[Numbers.length - 1]) + Number(cypherText[i])
                countChar = i
            } else {
                Numbers.push(Number(cypherText[i]))
                countChar = i
            }
        }
    }
    for (j of Numbers) {
        Sum += j
    }
    Password = String(Sum)
    while (Password.length < 4) {
        Password = "0" + Password
    }
    return String(Password)
    
}

console.log(atmPassword("a1b2c3d4e5f6g7h8i9"));


module.exports = atmPassword