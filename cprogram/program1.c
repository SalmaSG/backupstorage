/*write a program to display the colour of the
spectrum (VIBGYOR) according to the user's choice.

*/
#include <stdio.h>
#include<math.h>
int main()
{
    char color;
    printf("Enter the first letter of the colour of the spectrum (VIBGYOR): ");
    scanf(" %c", &color);


    
    if (color == 'V' || color == 'v')
    {
        printf("The colour is Violet");
    }
    else if (color == 'I' || color == 'i')
    {
        printf("The colour is Indigo");
    }
    else if (color == 'B' || color == 'b')
    {
        printf("The colour is Blue");
    }
    else if (color == 'G' || color == 'g')
    {
        printf("The colour is Green");
    }
    else if (color == 'Y' || color == 'y')
    {
        printf("The colour is Yellow");
    }
    else if (color == 'O' || color == 'o')
    {
        printf("The colour is Orange");
    }
    else if (color == 'R' || color == 'r')
    {
        printf("The colour is Red");
    }
    else
    {
        printf("Invalid input! Please enter a valid first letter of the colour of the spectrum (VIBGYOR).");
    }

    return 0;
}
