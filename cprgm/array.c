#include<stdio.h>
int main(){
    int a=10,b=20,c=30;//.....
    int arr[5];//array declaration and initialization
    
    for(int i=0;i<5;i++){
        printf("Enter element %d: ", i+1);
        scanf("%d", &arr[i]);
    }

    for(int i=0;i<5;i++){
        printf("Element %d: %d\n", i+1, arr[i]);
    }
    return 0;
}