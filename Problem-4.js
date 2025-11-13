 // Get the total count of number listed in the dictionary which is multiple of [1,2,3,4,5,6,7,8,9]

class MultipleCounter {
  countMultiples(numbers) {
    let result = {};

    for (let i = 1; i <= 9; i++) {
      let count = 0;
      for (let num of numbers) {
        if (num % i === 0) {
          count++;
        }
      }
      result[i] = count;
    }

    return result;
  }
}

const counter = new MultipleCounter();
const input = [1, 2, 8, 9, 12, 46, 76, 82, 15, 20, 30];
console.log(counter.countMultiples(input));
