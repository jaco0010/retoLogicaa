package NoSingleton;

public class MainNoSingleton {
    public static void main(String[] args) {
        NoSingleton a = new NoSingleton();
        NoSingleton b = new NoSingleton();
        a.incrementar();
        System.out.println(a.valor); // 1
        System.out.println(b.valor); // 0
    }
}
//a y b son objetos distintos. Cambiar uno no cambia al otro.