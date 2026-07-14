#include<stdio.h>
int main(){

    int i,j;
    //outer loop 

//1
//1 2
//1 2 3
//1 2 3 4
//1 2 3 4 5

    for(i=1;i<=5;i++){
        //inner loop
        for(j=1;j<=i;j++){
            printf("%d ",j);
        }
        printf("\n");
    }
}