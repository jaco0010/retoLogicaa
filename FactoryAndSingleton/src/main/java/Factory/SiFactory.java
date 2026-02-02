package Factory;

class AnimalFactory {
    public static Animal crear(String tipo) {
        if (tipo.equals("perro")) return new Perro();
        if (tipo.equals("gato")) return new Gato();
        return null;
    }
}

public class SiFactory {
    public static void main(String[] args) {
        Animal a1 = AnimalFactory.crear("perro");
        Animal a2 = AnimalFactory.crear("gato");
        a1.sonido(); // Guau
        a2.sonido(); // Miau
    }
}

//El código principal no usa new directamente.
//Solo llama al método crear() para obtener el objeto que necesita.

//Qué hace:
//Centraliza y controla la creación de objetos:
// el cliente no necesita saber qué clase concreta se está creando.

//Resultado esperado:
//Cada vez que pides un objeto mediante la fábrica puedes obtener distintos objetos según parámetros o lógica.