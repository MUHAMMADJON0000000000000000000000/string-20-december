//1
const sonlar = [0, 20, 30, -5];
const new1 = sonlar.map((c) => c * 1.8 + 32);
console.log(new1);
//2
const narsalar = ["Monitor", "Klaviatura", "Sichqoncha"];
const withId = narsalar.map((name, index) => ({
  id: index + 1,
  name: name,
}));
console.log(withId);
//3
const Narxi = [10000, 20000, 50000];
Narxi.forEach((price) => {
  const shunchadan = price * 0.1;
  console.log(
    `${price} so'mlik mahsulotning 10% chegirmasi ${shunchadan} so'm`
  );
});
//4
const sonlar2 = [1, 2, 3, 4, 5, 6, 7, 8];
let juftlar = 0;
let toqlar = 0;

sonlar2.forEach((num) => {
  if (num % 2 === 0) juftlar++;
  else toqlar++;
});

console.log(juftlar, toqlar);

/////1
const sonlar = [0, 20, 30, -5];
const new1 = sonlar.map((c) => c * 1.8 + 32);
console.log(new1);
//2
const narsalar = ["Monitor", "Klaviatura", "Sichqoncha"];
const withId = narsalar.map((name, index) => ({
  id: index + 1,
  name: name,
}));
console.log(withId);
//3
const Narxi = [10000, 20000, 50000];
Narxi.forEach((price) => {
  const shunchadan = price * 0.1;
  console.log(
    `${price} so'mlik mahsulotning 10% chegirmasi ${shunchadan} so'm`
  );
});
//4
const sonlar2 = [1, 2, 3, 4, 5, 6, 7, 8];
let juftlar = 0;
let toqlar = 0;

sonlar2.forEach((num) => {
  if (num % 2 === 0) juftlar++;
  else toqlar++;
});

console.log(juftlar, toqlar);
