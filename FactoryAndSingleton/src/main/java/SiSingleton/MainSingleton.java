package SiSingleton;

public class MainSingleton {
    public static void main(String[] args) {
        ContadorSingleton a = ContadorSingleton.getInstancia();
        ContadorSingleton b = ContadorSingleton.getInstancia();
        a.valor++;
        System.out.println(a.valor); // 1
        System.out.println(b.valor); // 1

    }
}
//getInstancia() siempre da la misma instancia.
//a y b son el mismo objeto


//Cuándo se usa el Singleton
//Cuando solo necesitas un objeto para toda la aplicación —por ejemplo,
// una configuración global o un gestor de conexión que no puede duplicarse

//Resultado esperado:
//Cada vez que pides la instancia obtienes el mismo objeto, siempre