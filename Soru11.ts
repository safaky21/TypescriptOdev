type UnwrapPromise<T> = T extends Promise<infer U> ? U : T;

type pNum = Promise<number>;
type regularNum = number;

let val1: UnwrapPromise<pNum> = 10;
let val2: UnwrapPromise<regularNum> = 20;

// @ts-expect-error
let val3: UnwrapPromise<pNum> = "string"; 

console.log("Tip Çıkarımı Başarılı (1):", val1);
console.log("Tip Çıkarımı Başarılı (2):", val2);