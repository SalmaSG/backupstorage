#include<stdio.h>
int main()
{
    int a;
    printf("Enter a number: ");
    scanf("%d",&a);
/*check number is even or odd*/
    if (a%2==0)
    {
       printf("a is even"); /* code */
    }
    else{
        printf("a is odd");
    }
    return 0;
    
}