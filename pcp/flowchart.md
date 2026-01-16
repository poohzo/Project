# Electricity Bill Calculation Flowchart

```mermaid
graph TD
    Start([Start]) --> Input[Input units kWh]
    Input --> Check1{units <= 150?}
    
    Check1 -- Yes --> Calc1[Cost = units * 3.50]
    Check1 -- No --> Check2{units <= 400?}
    
    Check2 -- Yes --> Calc2[Cost = 150 * 3.50 + units - 150 * 4.20]
    Check2 -- No --> Calc3[Cost = 150 * 3.50 + 250 * 4.20 + units - 400 * 5.00]
    
    Calc1 --> Service[Add 50 Baht Service Charge]
    Calc2 --> Service
    Calc3 --> Service
    
    Service --> Output[Display Total Bill]
    Output --> End([End])
```
