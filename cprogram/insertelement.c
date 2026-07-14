#include<stdio.h>
//function declaration
int insertElement(int pos,int value, int arr[]);
int deleteElement(int pos, int arr[]);
int main(){

    int arr[5]={0,0,0,0,0};
    int pos;
    int value;
printf("\nEnter the position to delete the element (0-4): ");
    scanf("%d", &pos);
    int result = deleteElement(pos, arr);
    if(result){
    for(int i=0;i<5;i++){
        printf("%d ", arr[i]);
    }
}
    printf("Enter the position to insert the element (0-4): ");
    scanf("%d", &pos);
    printf("Enter the value to insert: ");
    scanf("%d", &value);
    int result = insertElement(pos, value, arr);
    if(result){
    for(int i=0;i<5;i++){
        printf("%d ", arr[i]);
    }

    
}else{
    printf("Invalid position! Please enter a position between 0 and 4.");
}

    printf("\n");
}
//function definition
int insertElement(int pos, int value, int *arr){
    if(pos>=0 && pos<5){
        *(arr + pos) = value;
        return 1; // success
    } else {
        return 0; // failure
    }
}

int deleteElement(int pos, int *arr){
    if(pos>=0 && pos<5){
        *(arr + pos) = 0; // reset to default value
        return 1; // success
    } else {
        return 0; // failure
    }
}