class Shape {
    area() {
        return 0;
    }
}

class Circle extends Shape {
    constructor(radius) {
        super();
        this.radius = radius;
    }

    area() {
        return Math.PI * this.radius * this.radius;
    }
}

class Rectangle extends Shape {
    constructor(length, width) {
        super();
        this.length = length;
        this.width = width;
    }

    area() {
        return this.length * this.width;
    }
}

const circle = new Circle(5);
const rectangle = new Rectangle(10, 5);

console.log("Circle Area:", circle.area().toFixed(2));
console.log("Rectangle Area:", rectangle.area());