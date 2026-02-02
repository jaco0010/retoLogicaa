package org.example;


public class Main {
    public static void main(String[] args) {

        // Interfaz común
        interface Shape {
            void draw();
        }

// Clases concretas
        class Circle implements Shape {
            public void draw() { System.out.println("Dibujando un círculo"); }
        }

        class Rectangle implements Shape {
            public void draw() { System.out.println("Dibujando un rectángulo"); }
        }

// Fábrica
        class ShapeFactory {
            Shape getShape(String type) {
                if (type.equals("circle")) return new Circle();
                if (type.equals("rectangle")) return new Rectangle();
                return null;
            }
        }

// Uso
        ShapeFactory factory = new ShapeFactory();
        Shape s = factory.getShape("circle");
        s.draw(); // Dibujando un círculo

    }
    }
