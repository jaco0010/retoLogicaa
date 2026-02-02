package org.example;

public class Contact {
    String name;
    String lastName;
    int phone;
    String phoneType;

    public Contact(String name, String lastName, int phone, String phoneType) {
        this.name = name;
        this.lastName = lastName;
        this.phone = phone;
        this.phoneType = phoneType;
    }
    public void showinformation(){
        System.out.println("");
    }

    @Override
    public String toString(){
        return "Contacts{" +
                "email"
    }
}
