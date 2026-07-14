/*  factorial  of a number is the product of all 
positive integers less than or equal to that number 
5!=5*4*3*2*1

*/

#include<stdio.h>
int main(){
int fact=1;
/*
step1-> i=5, condition is true, fact=1*5=5 is decremented to 4
step2-> i=4, condition is true, fact=5*4=20 is decremented to 3
step3-> i=3, condition is true, fact=20*3=60 is decremented to 2
step4-> i=2, condition is true, fact=60*2=120 is decremented to 1
step5-> i=1, condition is true, fact=120*1=120 is decremented to 0
step6-> i=0, condition is false, loop terminates
*/
for(int i=5;i>0;i--){
 fact=fact*i;
}
printf("Factorial of 5 is: %d\n", fact);
}