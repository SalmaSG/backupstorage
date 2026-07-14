/*
 * DSA_Introduction.c
 *
 * Introduction to Data Structures & Algorithms (DSA)
 * This file contains an overview of a DSA course as commented documentation,
 * and a small runnable `main` that prints a concise introduction to stdout.
 *
 * Use: compile and run to display a short DSA introduction.
 * Example (Windows, with gcc):
 *   gcc -o dsa_intro DSA_Introduction.c
 *   .\dsa_intro
 *
 */

#include <stdio.h>

void print_header(void) {
    printf("Data Structures & Algorithms (DSA) - Introduction\n");
    printf("==============================================\n\n");
}

void print_overview(void) {
    printf("Course Overview:\n");
    printf("This class introduces fundamental data structures and algorithms used to solve computational problems efficiently.\n\n");
}

void print_objectives(void) {
    printf("Learning Objectives:\n");
    printf("- Understand algorithmic complexity (Big O, average/worst-case).\n");
    printf("- Implement common data structures: arrays, linked lists, stacks, queues, hash tables, trees, graphs, heaps.\n");
    printf("- Design and analyze algorithms for sorting, searching, traversal, and optimization.\n");
    printf("- Apply paradigms: divide-and-conquer, greedy, dynamic programming, backtracking.\n\n");
}

void print_topics(void) {
    printf("Typical Topics Covered:\n");
    printf("- Complexity analysis and problem-solving techniques\n");
    printf("- Arrays & strings; Linked lists; Stacks & queues\n");
    printf("- Trees (BSTs, traversal), Heaps & Priority Queues\n");
    printf("- Hash tables and hashing techniques\n");
    printf("- Graphs: BFS, DFS, shortest paths\n");
    printf("- Sorting: quicksort, mergesort, heapsort\n");
    printf("- Greedy algorithms, Dynamic Programming, Backtracking\n\n");
}

void print_first_week_plan(void) {
    printf("First-week Plan (suggested):\n");
    printf("1) Introduction, complexity, problem-solving strategies\n");
    printf("2) Arrays and strings: operations and problems\n");
    printf("3) Linked lists: implementation and common problems\n");
    printf("4) Stacks & queues: use-cases and exercises\n\n");
}

void print_tips(void) {
    printf("Tips for Success:\n");
    printf("- Practice by implementing each data structure from scratch.\n");
    printf("- Analyze complexity before coding.\n");
    printf("- Start with small test cases, then scale.\n");
    printf("- Use online judges for exposure to varied problems.\n\n");
}

int main(void) {
    print_header();
    print_overview();
    print_objectives();
    print_topics();
    print_first_week_plan();
    print_tips();

    printf("Example starter assignment:\n");
    printf("Implement a singly linked list with operations: insert, delete, reverse, detect cycle.\n");
    printf("Provide time/space complexity for each operation.\n\n");

    printf("Good luck!\n");
    return 0;
}
