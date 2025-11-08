class MemoryCache<K, V> {
  private data = new Map<K, V>();

  set(key: K, value: V): void {
    this.data.set(key, value);
  }

  get(key: K): V | undefined {
    return this.data.get(key);
  }

  clear(): void {
    this.data.clear();
  }
}
const cache = new MemoryCache<string, number>();
cache.set("item:22_price", 45);
console.log("Önbellek Değeri (İlk):", cache.get("item:22_price"));
cache.clear();
console.log("Önbellek Değeri (Temiz Sonrası):", cache.get("item:22_price"));