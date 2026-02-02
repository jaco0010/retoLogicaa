package org.example;

import java.util.List;

public class Agenda {

    private String name;
    private List<Contact> contacts;


    public void search() {
        System.out.println("searching for contacts");
    }

    public void sort() {
        System.out.println("sorting contacts");
    }

    public void order() {
        System.out.println("ordering contacts");
    }

    public void saveFavorite(){
        System.out.println("saving favorite contacts");
    }
}