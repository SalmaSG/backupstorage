#include<stdio.h>
#include<string.h>

int main()
{
    printf("===== STRING FUNCTIONS DEMO =====\n\n");

    // 1. strlen() - Get string length
    printf("1. strlen() - Get string length\n");
    char str1[] = "Hello World";
    printf("   String: \"%s\"\n", str1);
    printf("   Length: %lu\n\n", strlen(str1));

    // 2. strcpy() - Copy string
    printf("2. strcpy() - Copy string\n");
    char source[] = "Programming";
    char dest[50];
    strcpy(dest, source);
    printf("   Source: \"%s\"\n", source);
    printf("   Destination (copied): \"%s\"\n\n", dest);

    // 3. strcat() - Concatenate strings
    printf("3. strcat() - Concatenate strings\n");
    char str2[] = "Hello";
    char str3[] = " World";
    strcat(str2, str3);
    printf("   Result: \"%s\"\n\n", str2);

    // 4. strcmp() - Compare strings
    printf("4. strcmp() - Compare strings\n");
    char a[] = "apple";
    char b[] = "banana";
    char c[] = "apple";
    printf("   Comparing \"%s\" and \"%s\": %d (negative if first < second)\n", a, b, strcmp(a, b));
    printf("   Comparing \"%s\" and \"%s\": %d (0 if equal)\n\n", a, c, strcmp(a, c));

    // 5. strchr() - Find character in string
    printf("5. strchr() - Find character in string\n");
    char str4[] = "Hello World";
    char *pos = strchr(str4, 'o');
    printf("   String: \"%s\"\n", str4);
    printf("   Found 'o' at position: %ld\n\n", pos - str4);

    // 6. strstr() - Find substring in string
    printf("6. strstr() - Find substring in string\n");
    char text[] = "The quick brown fox";
    char *sub = strstr(text, "brown");
    printf("   Text: \"%s\"\n", text);
    if(sub != NULL) {
        printf("   Found \"brown\" at position: %ld\n\n", sub - text);
    }

    // 7. strrev() - Reverse string (non-standard)
    printf("7. Reversing string manually\n");
    char str5[] = "Reverse";
    int len = strlen(str5);
    for(int i = len - 1; i >= 0; i--)
        printf("%c", str5[i]);
    printf("\n   (Original: \"%s\")\n\n", str5);

    // 8. strtoupper and strtolower (non-standard, using manual approach)
    printf("8. Converting case (manual approach)\n");
    char str6[] = "HeLLo WoRLd";
    printf("   Original: \"%s\"\n", str6);
    printf("   Uppercase: ");
    for(int i = 0; str6[i] != '\0'; i++) {
        if(str6[i] >= 'a' && str6[i] <= 'z')
            printf("%c", str6[i] - 32);
        else
            printf("%c", str6[i]);
    }
    printf("\n\n");

    // 9. strncpy() - Copy n characters
    printf("9. strncpy() - Copy n characters\n");
    char src[] = "Programming";
    char dst[10];
    strncpy(dst, src, 7);
    dst[7] = '\0';  // Null terminate
    printf("   Copied 7 chars from \"%s\": \"%s\"\n\n", src, dst);

    // 10. strncat() - Concatenate n characters
    printf("10. strncat() - Concatenate n characters\n");
    char str7[] = "Hello";
    char str8[] = "World";
    strncat(str7, str8, 2);
    printf("   \"Hello\" + 2 chars from \"World\": \"%s\"\n\n", str7);

    // 11. strncmp() - Compare n characters
    printf("11. strncmp() - Compare n characters\n");
    char x[] = "Hello";
    char y[] = "Help!";
    printf("   Comparing first 3 chars of \"%s\" and \"%s\": %d\n\n", x, y, strncmp(x, y, 3));

    // 12. strcspn() - Find span
    printf("12. strcspn() - Find first occurrence of any character in set\n");
    char str9[] = "Hello World!";
    size_t pos2 = strcspn(str9, " !");
    printf("   First space/! in \"%s\" at position: %lu\n", str9, pos2);

    printf("\n===== END OF DEMO =====\n");

    return 0;
}