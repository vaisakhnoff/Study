class Car {
    constructor(brand, model) {
      this.brand = brand;
      this.model = model;
    }
  
    displayInfo() {
      console.log(`Car: ${this.brand} ${this.model}`);
    }
  }
  
  const car1 = new Car("toyota",2020);

  car1.displayInfo();
  