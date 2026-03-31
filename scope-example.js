globalScopeVariable = "This variable can be accessed anywhere."

let scriptScopeVariable = "This variable can be accessed anywhere."

if (true) {
    let blockScopeVariable = "This variable can only be accessed inside the code block where it was defined."
    if (1 + 1 === 2) {
        let secondBlockScopeVariable = "Another block scope variable."
        console.log(blockScopeVariable)
    }
    // console.log(secondBlockScopeVariable) // <--undefined
}

let exampleFunction = () => {
    let localScopeVariable = "This variable can only be accessed inside this function."
    let secondFunction = () => {
        console.log(localScopeVariable)
    }
    secondFunction()
}
exampleFunction()

console.log(globalScopeVariable)
console.log(scriptScopeVariable)
// console.log(blockScopeVariable) // <--undefined
// console.log(localScopeVariable) // <--undefined