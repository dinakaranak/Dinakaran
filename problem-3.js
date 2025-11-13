
// With a single integer as the input, generate the following until a = x [series of numbers as shown in below examples]

class SeriesGenerator {
  generateSeries(a) {
    let limit = (a % 2 === 0) ? a - 1 : a; 
    let result = [];

    for (let i = 1; i <= limit; i += 2) {
      result.push(i);
    }

    return result.join(", ");
  }
}

const series = new SeriesGenerator();
console.log(series.generateSeries(1)); 
console.log(series.generateSeries(2)); 
console.log(series.generateSeries(3)); 
console.log(series.generateSeries(4)); 
console.log(series.generateSeries(5)); 
console.log(series.generateSeries(6)); 
