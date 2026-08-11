function capitalize(str) {
    return str[0].toUpperCase() + str.slice(1).toLowerCase()
}

function reverseString(str) {
    return str.split('').reverse().join('')
}

function caesarCipher(str,count) {
    let alphaUpper = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('');
    let alphaLower = 'abcdefghijklmnopqrstuvwxyz'.split('');
    splittedString = str.split('');
    splittedString.forEach((alpha,index) => {
        if(alphaLower.includes(alpha)) {
            let num = (alphaLower.indexOf(alpha) + count ) < 26
            ? alphaLower.indexOf(alpha) + count 
            : alphaLower.indexOf(alpha) + count - 26
            splittedString[index] = alphaLower[num]
        } else if(alphaUpper.includes(alpha)) {
            let num = (alphaUpper.indexOf(alpha) + count ) < 26
            ? alphaUpper.indexOf(alpha) + count 
            : alphaUpper.indexOf(alpha) + count - 26
            splittedString[index] = alphaUpper[num]
        }
    })
    return splittedString.join('')
}

let Calculator = {
    "multiply": (a,b) => a*b,
    "divide": (a,b) => a/b,
    "sum": (a,b) => a+b,
    "subtract": (a,b) => a-b
}

function analyzeArray(arr) {
    let min = arr.reduce((prev,current)=> prev<current ? prev : current)
    let max = arr.reduce((prev,current) => prev>current ? prev : current)
    let average = arr.reduce((prev,current)=> prev + current) / arr.length
    let length = arr.length
    return {min, max, average, length}
}
export {capitalize, caesarCipher, reverseString, Calculator, analyzeArray}