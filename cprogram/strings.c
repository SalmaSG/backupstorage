#include<stdio.h>
int main(){

    char str[12]; // null character to terminate the string
    printf("Enter a string (max 5 characters): ");
    gets(str);
    
    
    printf("%s\n", str); // prints the first character of the string
    return 0;
}