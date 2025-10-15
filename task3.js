module.exports = function task3() {

// Refer to Task 2 in your Instructions to complete this task
const f = "Fizz"
const b = "Buzz"
for (let i = 1; i <= 105; i++) {
    if (i%3==0 && i%5==0) {
        console.log(`${f}${b}`) 
    } else if (i%5==0) {
        console.log(b)
    } else if (i%3==0) {
        console.log(f)
      
    }  else {
      console.log(i)
    }
    }
}