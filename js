const arr = [5, 9, 12, 11];


function isComposite(num) {
  if (num < 4) return false; 
  for (let i = 2; i <= Math.sqrt(num); i++) {
    if (num % i === 0) return true;
  }
  return false;
}

const result = arr.filter(isComposite);

console.log(result); 
