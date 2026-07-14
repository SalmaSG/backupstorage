#include <stdio.h>

int main(void) {
    int i;
    int n = 5;

    printf("for loop example:\n");
    for (i = 1; i <= n; i++) {
        printf("  i = %d\n", i);
    }

    printf("\nwhile loop example:\n");
    i = 1;
    while (i <= n) {
        printf("  i = %d\n", i);
        i++;
    }

    printf("\ndo-while loop example:\n");
    i = 1;
    do {
        printf("  i = %d\n", i);
        i++;
    } while (i <= n);

    return 0;
}
