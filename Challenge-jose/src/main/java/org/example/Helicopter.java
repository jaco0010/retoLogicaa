package org.example;

public class Helicopter extends Engine {

    private boolean flying;
    private int rotors;
    private String model;

    public void takeOff() {
        flying = true;
        System.out.println("Helicopter taking off");
    }

    public void land() {
        flying = false;
        System.out.println("Helicopter landing safely");
    }

    @Override
    public void sail() {

    }
}