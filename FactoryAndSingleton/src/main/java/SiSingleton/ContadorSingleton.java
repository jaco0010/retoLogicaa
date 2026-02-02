package SiSingleton;

public class ContadorSingleton {
    private static ContadorSingleton instancia = null;

    public int valor = 0;

    private ContadorSingleton() {}

    public static ContadorSingleton getInstancia() {
        if (instancia == null) {
            instancia = new ContadorSingleton();
        }
        return instancia;
    }
}

//Qué hace:
//Garantiza una sola instancia de una clase en todo el programa y ofrece un punto de acceso global a esa instancia.
