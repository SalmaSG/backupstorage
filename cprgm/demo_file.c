#include <stdio.h>

int main() {
  FILE *fptr;

  // Open a file in writing mode
  fptr = fopen("filename.txt", "w");
fptr = fopen("filename.txt", "a");

// Append some text to the file
fprintf(fptr, "\nHi everybody!");
  // Write some text to the file
  fprintf(fptr, "Alfiya\n");

  // Close the file
  fclose(fptr);

  return 0;
}
