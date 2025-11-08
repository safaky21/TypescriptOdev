# TypeScript İleri Düzey Tipler ve Implementasyon Ödevi

Bu depo, ileri düzey TypeScript özelliklerini (Generics, Mapped Types, Conditional Types, Class Implementations) uygulamalı olarak kanıtlayan 20 ayrı `.ts` dosyasından oluşmaktadır.

---

## Aşama 1: Sınıf ve Fonksiyon Implementasyonları

Bu bölümdeki kodlar, istenen konsol çıktılarını alabilmek için gerekli olan sınıf/fonksiyon yapısını ve erişim belirleyicilerini kanıtlar.

### Soru 1: Jenerik Dizi Birleştirme

`mergeArrays` fonksiyonu, `T` ve `U` jenerik tiplerini kullanarak iki farklı diziyi tek bir `(T | U)[]` dizisinde birleştirir.

### Soru 2: Tip Koruyucuları (Type Guards)

`useVehicle` fonksiyonu, `Car` ve `Truck` sınıflarını kontrol etmek için `instanceof` operatörünü kullanarak güvenli tip daraltmayı (type narrowing) kanıtlar.

### Soru 3: Sınıf ve Erişim Belirleyiciler

`Logger` sınıfı, `logHistory` dizisinin erişim belirleyicisi olarak `private` kullanıldığını ve geçmişe sadece `getHistory` metodu ile ulaşılabildiğini gösterir.

### Soru 4: `keyof` ile Jenerik Fonksiyon

`getProperty` fonksiyonu, `T` tipi bir nesne ve `K extends keyof T` tipi bir anahtar alarak, TypeScript'in anahtar/değer ilişkisini jenerik olarak doğruladığını kanıtlar.

### Soru 5: Fonksiyon Aşırı Yüklemesi (Overloading)

`search` fonksiyonu, farklı parametre tiplerine göre farklı dönüş tipleri (ID ile `User`, isim ile `User[]`) sağlayan aşırı yükleme imzasını kullanır.

### Soru 6: Jenerik Sınıf Implementasyonu

`MemoryCache` sınıfı, `Map` veri yapısını `K` (Key) ve `V` (Value) jenerik tipleriyle kullanarak tip güvenli bir önbellek mekanizması oluşturur.

### Soru 7: `Partial` ile Güncelleme Fonksiyonu

`updateUser` fonksiyonu, `Partial<User>` ile kısmi güncellemeleri kabul eder ve güncellenen nesneyi `Readonly<User>` olarak döndürerek immutability (değiştirilemezlik) ilkesini uygular.

### Soru 8: Rest Parametreleri

`sum` fonksiyonu, belirsiz sayıda sayısal argümanı yakalamak ve işlemek için `...rest parameters` sözdizimini kullanır.

### Soru 9: Soyut Sınıf (Abstract Class)

`Shape` soyut sınıfı, türeyen `Circle` sınıfı tarafından implement edilmesi zorunlu olan `abstract getArea()` metodunu tanımlar.

### Soru 10: Statik Özellikler ve Metotlar

`MathHelper` sınıfı, örneği oluşturulmadan doğrudan sınıf üzerinden erişilebilen `static PI` ve `static calculateCircumference` metotlarını içerir.

---

## Aşama 2: İleri Düzey Tip Tanımlamaları

Bu bölümdeki çözümler, TypeScript derleyicisinin hatalarını gidermek için sadece karmaşık tip tanımlarını kullanır.

### Soru 11: Koşullu Tipler

`UnwrapPromise<T>` tipi, `T extends Promise<infer U>` koşulunu kullanarak Promise sarmalayıcısını çözer veya orijinal tipi döndürür.

### Soru 12: `infer` ile Fonksiyon Dönüş Tipi

`GetReturnType<T>` tipi, `infer R` anahtar kelimesi ile herhangi bir fonksiyonun dönüş tipini dinamik olarak yakalar.

### Soru 13: Mapped Types ve Template Literals

`CreateGetters<T>` tipi, `as` anahtar kelimesi ve Template Literal tiplerini (`get${Capitalize<K>}`) kullanarak nesne özelliklerini getter fonksiyonlarına dönüştürür.

### Soru 14: Rekürsif Tipler

`DeepReadonly<T>` tipi, iç içe nesne yapılarını da salt okunur yapmak için kendi tipini rekürsif olarak çağırır.

### Soru 15: Mapped Types ile Filtreleme

`PickByValueType<T, V>` tipi, `T` nesnesi üzerinde döngü kurar ve sadece değeri `V` tipine uyan anahtarları tutar.

### Soru 16: Nominal Tipleme

`Brand<T, U>` tipi, `string` gibi yapısal tipleri bile (Structural Typing) farklı etiketlerle (`UserID`, `PostID`) işaretleyerek atama hatalarını engeller.

### Soru 17: Dağılmış Koşullu Tipler

`FilterUnion<T, U>` tipi, Union tipler üzerinde dağılım ilkesini kullanarak (`T extends U ? never : T`) Union kümesinden belirli tipleri çıkarır (`Exclude` mantığı).

### Soru 18: `infer` ile Fonksiyon Parametresi

`LastParameter<T>` tipi, `infer L`'yi dizinin son elemanı olarak yakalayan Tuple tipleriyle çalışarak fonksiyonun son parametresinin tipini döndürür.

### Soru 19: `infer` ile Dizi Elemanı Tipi

`Flatten<T>` tipi, `T`'nin bir dizi olduğunu kontrol eder ve `infer U` ile dizinin eleman tipini çıkarır.

### Soru 20: Template Literal Parsing (Rekürsif)

`ParseRouteParams<T>` tipi, URL stringlerini parse etmek için koşullu tipleri ve Template Literal String'leri rekürsif olarak kullanarak dinamik bir parametre nesnesi tipi oluşturur.
