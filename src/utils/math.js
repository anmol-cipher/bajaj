function fibonacci(n) {
  
  const res = [];
  if (n <= 0) return res;
  let a = 0n;
  let b = 1n;
  for (let i = 0; i < n; i += 1) {
    res.push(a.toString());
    const c = a + b;
    a = b;
    b = c;
  }
  return res;
}

function isPrime(num) {
  if (num <= 1) return false;
  if (num <= 3) return true;
  if (num % 2 === 0 || num % 3 === 0) return false;
  const limit = Math.floor(Math.sqrt(num));
  for (let i = 5; i <= limit; i += 6) {
    if (num % i === 0 || num % (i + 2) === 0) return false;
  }
  return true;
}

function filterPrimes(arr) {
  return arr.filter((x) => isPrime(x));
}

function gcd(a, b) {
  a = Math.abs(a);
  b = Math.abs(b);
  while (b) {
    const t = b;
    b = a % b;
    a = t;
  }
  return a;
}

function hcfOfArray(arr) {
  if (!arr || arr.length === 0) return 0;
  return arr.reduce((acc, v) => gcd(acc, v), arr[0]);
}

function lcm(a, b) {
  if (a === 0 || b === 0) return 0;
  return Math.abs((a / gcd(a, b)) * b);
}

function lcmOfArray(arr) {
  if (!arr || arr.length === 0) return 0;
  return arr.reduce((acc, v) => lcm(acc, v), arr[0]);
}

module.exports = { fibonacci, filterPrimes, lcmOfArray, hcfOfArray };

