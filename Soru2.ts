class Car {
  drive() {
    console.log("SUV yolda ilerliyor...");
  }
}
class Truck {
  drive() {
    console.log("Kamyonet yolda ilerliyor...");
  }
  loadCargo() {
    console.log("Malzeme kutuları indiriliyor...");
  }
}
type Vehicle = Car | Truck;
function useVehicle(vehicle: Vehicle) {
  vehicle.drive();
  if (vehicle instanceof Truck) {
    vehicle.loadCargo();
  }
}
const mySUV = new Car();
const smallTruck = new Truck();
useVehicle(mySUV);
useVehicle(smallTruck);