#include<stdio.h>
int main(){
    // int a=10,b=20,c=30;//.....
    int a,b,c;
    printf("Enter value of a: ");
    scanf("%d",&a);
    printf("Enter value of b: ");
    scanf("%d",&b);
    printf("Enter value of c: ");
    scanf("%d",&c);
    int sum;
    sum=a+b+c;
    int sub;
    sub=a-b-c;
    printf("Sum of a,b,c is: %d\n",sum);
    printf("Sub of a,b,c is: %d\n",sub);
    return 0;
}