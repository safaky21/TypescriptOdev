function getProperty<T, K extends keyof T>(obj: T, key: K): T[K] {
  return obj[key];
}
const client = { name: "Veli", rating: 55 };
console.log("Veli'nin Adı:", getProperty(client, "name"));
console.log("Veli'nin Puanı:", getProperty(client, "rating"));