import java.util.Scanner;

public class ElectricityCalculator {
    public static void main(String[] args) {
        Scanner scanner = new Scanner(System.in);

        System.out.print("Enter electricity consumption (kWh): ");
        double units = scanner.nextDouble();

        double totalCost = calculateCost(units);
        double serviceCharge = 50.0;
        double finalBill = totalCost + serviceCharge;

        System.out.println("------------------------------------");
        System.out.printf("Consumption: %.2f units\n", units);
        System.out.printf("Energy Cost: %.2f Baht\n", totalCost);
        System.out.printf("Service Charge: %.2f Baht\n", serviceCharge);
        System.out.printf("Total Electricity Bill: %.2f Baht\n", finalBill);
        System.out.println("------------------------------------");

        scanner.close();
    }

    public static double calculateCost(double units) {
        double cost = 0;

        if (units <= 150) {
            cost = units * 3.50;
        } else if (units <= 400) {
            cost = (150 * 3.50) + ((units - 150) * 4.20);
        } else {
            cost = (150 * 3.50) + (250 * 4.20) + ((units - 400) * 5.00);
        }

        return cost;
    }
}
