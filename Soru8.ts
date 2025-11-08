function sum(...nums: number[]): number {
  return nums.reduce((total, n) => total + n, 0);
}
console.log("Toplam 1:", sum(5, 10, 15));
console.log("Toplam 2:", sum(1000, 2000, 50));