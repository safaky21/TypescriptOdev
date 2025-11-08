class MathHelper {
  static PI = 3.14159;

  static calculateCircumference(radius: number): number {
    return 2 * MathHelper.PI * radius;
  }
}
console.log("PI Değeri:", MathHelper.PI);
console.log("Çevre (r=20):", MathHelper.calculateCircumference(20));