#include<stdio.h>
struct Book {
    int book_id;
    char book_title[50];
    float book_price;
    };
typedef struct Book Book;
int main(){
    for(;;){
        printf("1. Add Book\n");
        printf("2. Display Books\n");
        printf("3. Exit\n");
        printf("Enter your choice: ");
        int choice;
        scanf("%d", &choice);
        switch(choice) {
            case 1:
                // Add Book logic
                break;
            case 2:
                // Display Books logic
                break;
            case 3:
                // Exit
                return 0;
            default:
                printf("Invalid choice!\n");
        }
    }
}