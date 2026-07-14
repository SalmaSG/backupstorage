#include<stdio.h>
union Data {
    int intValue;
    float floatValue;
    char charValue;
};
typedef union Data Data;
int main() {
    Data data;
    data.intValue = 42; // Assign an integer value to the union
    printf("Integer value: %d\n", data.intValue);
    
    data.floatValue = 3.14; // Assign a float value to the union (overwrites intValue)
    printf("Float value: %.2f\n", data.floatValue);
    
    data.charValue = 'A'; // Assign a char value to the union (overwrites floatValue)
    printf("Character value: %c\n", data.charValue);
    
    return 0;
}