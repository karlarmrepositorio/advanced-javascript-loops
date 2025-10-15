module.exports = function task4() {
const f = "Fizz"
const b = "Buzz"
const w = "Woof"
// Refer to Task 4 in your Instructions to complete this task

for (let i = 1; i < 106; i++) {
    if (i% 3 === 0 && i%5 === 0 && i%7 === 0) {
      console.log(`${f}${b}${w}`)
    } else if ( i% 3 === 0 && i% 7 === 0) {
      console.log(`${f}${w}`)
    } else if ( i% 5 === 0 && i% 7 === 0) {
      console.log(`${b}${w}`)
    } else if (i%3 === 0 && i%5 === 0) {
      console.log(`${f}${b}`)
    } else if (i%3 === 0) {
      console.log(f)
    } else if (i%5 === 0) {
      console.log(b)
    } else if (i% 7 === 0) {
      console.log(w)
    } else {
        console.log(i)
    }
      };
}
