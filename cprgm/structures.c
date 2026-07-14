#include<stdio.h>
#include<string.h>
struct Book {
    int book_id;
    char book_title[50];
    float book_price;
    };
typedef struct Book Book;
void displayBookDetails(Book *book) {
    printf("Book ID: %d\n", book->book_id);
    printf("Book Title: %s\n", book->book_title);
    printf("Book Price: %.2f\n", book->book_price);
}
int main(){
     // Create an alias for struct Book
    Book book1,book2;
    Book *book_ptr; // Declare a pointer to a struct Book
    Book book3 = {3, "1984", 12.99}; // Initialize a struct variable using an initializer list
    book1.book_id = 1;
    book1.book_price = 9.99;
    strcpy(book1.book_title, "The Great Gatsby"); // Assigning a string to the book_title field
    book2.book_id = 2;
    book2.book_price = 14.99;
    strcpy(book2.book_title, "To Kill a Mockingbird"); // Assigning a string to the book_title field
    book_ptr = &book1; // Assign the address of book1 to the pointer
   
    displayBookDetails(&book1); // Pass the dereferenced pointer to a function
    displayBookDetails(&book2); // Pass the address of book2 to a function
    displayBookDetails(&book3); // Pass the address of book3 to a function
    return 0;
}