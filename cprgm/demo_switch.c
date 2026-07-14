/* demo_switch.c
 * Demonstrates several uses of the C `switch` statement:
 * - mapping numbers to day names
 * - a tiny calculator using operator switch
 * - character classification with grouped cases
 * - fall-through behavior example
 *
 * Compile (with GCC):
 *   gcc demo_switch.c -o demo_switch.exe
 * Run:
 *   demo_switch.exe
 */

#include <stdio.h>
#include <ctype.h>

int main(void) {
    int choice;

    printf("Switch statement demo\n");
    printf("1) Day name from number\n");
    printf("2) Simple calculator (+ - * /)\n");
    printf("3) Character classification (vowel/consonant)\n");
    printf("4) Fall-through example\n");
    printf("0) Exit\n");

    while (1) {
        printf("\nEnter choice: ");
        if (scanf("%d", &choice) != 1) {
            // on bad input, clear stdin and continue
            int c; while ((c = getchar()) != '\n' && c != EOF) {}
            continue;
        }
        if (choice == 0) break;

        switch (choice) {
            case 1: {
                int day;
                printf("Enter day number (1-7): ");
                if (scanf("%d", &day) != 1) { int c; while ((c = getchar()) != '\n' && c != EOF) {} break; }
                switch (day) {
                    case 1: printf("Sunday\n"); break;
                    case 2: printf("Monday\n"); break;
                    case 3: printf("Tuesday\n"); break;
                    case 4: printf("Wednesday\n"); break;
                    case 5: printf("Thursday\n"); break;
                    case 6: printf("Friday\n"); break;
                    case 7: printf("Saturday\n"); break;
                    default: printf("Invalid day number\n");
                }
                break;
            }

            case 2: {
                double a, b;
                char op;
                printf("Enter expression (e.g. 3 + 4): ");
                if (scanf("%lf %c %lf", &a, &op, &b) != 3) { int c; while ((c = getchar()) != '\n' && c != EOF) {} break; }
                switch (op) {
                    case '+': printf("%g %c %g = %g\n", a, op, b, a + b); break;
                    case '-': printf("%g %c %g = %g\n", a, op, b, a - b); break;
                    case '*': printf("%g %c %g = %g\n", a, op, b, a * b); break;
                    case '/':
                        if (b == 0.0) printf("Error: division by zero\n");
                        else printf("%g %c %g = %g\n", a, op, b, a / b);
                        break;
                    default: printf("Unknown operator '%c'\n", op);
                }
                break;
            }

            case 3: {
                char ch;
                printf("Enter a character: ");
                if (scanf(" %c", &ch) != 1) { int c; while ((c = getchar()) != '\n' && c != EOF) {} break; }
                ch = tolower((unsigned char)ch);
                switch (ch) {
                    case 'a':
                    case 'e':
                    case 'i':
                    case 'o':
                    case 'u':
                        printf("Vowel\n");
                        break;
                    default:
                        if (isalpha((unsigned char)ch)) printf("Consonant\n");
                        else printf("Not an alphabetic character\n");
                }
                break;
            }

            case 4: {
                int n;
                printf("Enter a small number (0-3): ");
                if (scanf("%d", &n) != 1) { int c; while ((c = getchar()) != '\n' && c != EOF) {} break; }
                switch (n) {
                    case 0:
                        printf("Zero\n");
                        break;
                    case 1:
                        printf("One\n");
                        /* fall-through intentionally */
                    case 2:
                        printf("One or Two (or fell through)\n");
                        break;
                    case 3:
                        printf("Three\n");
                        break;
                    default:
                        printf("Other number\n");
                }
                break;
            }

            default:
                printf("Unknown menu choice\n");
        }
    }

    printf("Goodbye\n");
    return 0;
}
