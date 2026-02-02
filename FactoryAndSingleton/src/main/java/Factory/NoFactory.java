package Factory;

interface Animal {
    void sonido();
}

class Perro implements Animal {
    public void sonido() { System.out.println("Guau"); }
}

class Gato implements Animal {
    public void sonido() { System.out.println("Miau"); }
}

public class NoFactory {
    public static void main(String[] args) {
        Animal p = new Perro();
        Animal g = new Gato();
        p.sonido(); // Guau
        g.sonido(); // Miau
    }
}
 //El código principal decide qué clase crear con new.

