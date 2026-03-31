let passed = 0
let failed = 0
let total = 5

if (
  returnNthLetter("Saturn", 0) === "S" &&
  returnNthLetter("Mercury", 5) === "r"
) {
  console.log('1. returnNthLetter: ✅')
  passed += 1
} else {
  console.log('1. returnNthLetter: ❌')
  failed += 1
}

const doubled = doubleArrayOfNumbers([-1, 0, 60.5])
if (
    doubled &&
    doubled[0] === -2 &&
    doubled[1] === 0 &&
    doubled[2] === 121
) {
  console.log('2. doubleArrayOfNumbers: ✅')
  passed += 1
} else {
  console.log('2. doubleArrayOfNumbers: ❌')
  failed += 1
}

if (
    stringToNumber("50") === 50 &&
    isNaN(stringToNumber("Javascript"))
) {
  console.log('3. stringToNumber: ✅')
  passed += 1
} else {
  console.log('3. stringToNumber: ❌')
  failed += 1
}

let counter = 0
let incrementCounter = () => counter++

runFunctionXTimes(incrementCounter, 4)
if (
    counter === 4
) {
  console.log('4. runFunctionXTimes: ✅')
  passed += 1
} else {
  console.log('4. runFunctionXTimes: ❌')
  failed += 1
}

let obj = makeNullObject(["March", "April", "May"])
if (
    obj &&
    obj["March"] === null &&
    obj["May"] === null &&
    obj["June"] === undefined
) {
  console.log('5. makeNullObject: ✅')
  passed += 1
} else {
  console.log('5. makeNullObject: ❌')
  failed += 1
}

console.log(`${passed}/${passed + failed}`)

const statusIcon = document.getElementById('status-icon')

if (statusIcon) {
  statusIcon.textContent = passed === total ? '⛅' : '🌧️'
}
