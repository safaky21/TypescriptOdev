function mergeArrays<T, U>(arr1: T[], arr2: U[]): (T | U)[] {
    return [...arr1, ...arr2];
}
const codes = [10, 20, 30];
const cities = ["X", "Y", "Z"];
console.log("Birleştirilmiş Dizi:", mergeArrays(codes, cities));