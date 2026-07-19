function fibbonacci(n) {
  let array = [];

  for (let i = 0; i < n; i++) {
    if (i < 2) {
      array.push(i)
    } else {
      array.push(array[i-2] + array[i-1])
    }
  }
  console.log(array);
}

fibbonacci(8);