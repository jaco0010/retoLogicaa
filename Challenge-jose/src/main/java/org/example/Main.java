package org.example;

public class Main {
    public static void main(String[] args) {

        Automobile car = new Automobile();
        car.startEngine();
        car.accelerate();
        car.decelerate();
        System.out.println("\n");
        }

        Helicopter helicopter = new Helicopter();
            helicopter.takeOff();
        helicopter.accelerate();
        helicopter.land();
        System.out.println("\n");
        Ship ship = new Ship();






        Ship.sail();
        Ship.accelerate(30);
        Ship.anchor();
    }
}

