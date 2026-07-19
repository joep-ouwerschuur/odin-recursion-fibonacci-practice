const fibbonacci = (n) => {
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

const fibsRec = (n) => {

    if (n <= 0) return [];
    if (n === 1) return [0];
    if (n === 2) return [0, 1];

    const array = fibsRec(n - 1);

    // Dit pushed een na laatste + laatste in array
    array.push(array[array.length - 2] + array[array.length - 1]); 


    return array;
}

const reverse = (string) => {

  if (string.length === 0) return "";

  const reversed = reverse(string.slice(1));

  return reversed + string[0];
}

const countLetters = (string) => {

  
  if (string.length === 0) return 0;

  const amount = countLetters(string.slice(1));

  return amount + 1;
}

            

console.log(countLetters("recursion"));

