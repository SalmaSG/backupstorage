#include <iostream>
#include <vector>
#include <array>

int main() {
    std::cout << "--- for loop ---\n";
    for (int i = 0; i < 5; ++i) std::cout << i << ' ';
    std::cout << "\n\n";

    std::cout << "--- while loop ---\n";
    int w = 0;
    while (w < 3) {
        std::cout << w << ' ';
        ++w;
    }
    std::cout << "\n\n";

    std::cout << "--- do-while loop ---\n";
    int d = 0;
    do {
        std::cout << d << ' ';
        ++d;
    } while (d < 2);
    std::cout << "\n\n";

    std::cout << "--- range-based for ---\n";
    std::vector<int> v{10, 20, 30};
    for (int x : v) std::cout << x << ' ';
    std::cout << "\n\n";

    std::cout << "--- nested loops (triangle) ---\n";
    for (int row = 1; row <= 4; ++row) {
        for (int col = 0; col < row; ++col) std::cout << '*';
        std::cout << '\n';
    }
    std::cout << "\n";

    std::cout << "--- break and continue ---\n";
    for (int k = 0; k < 10; ++k) {
        if (k % 2 == 0) continue; // skip even
        if (k > 7) break;         // stop when >7
        std::cout << k << ' ';
    }
    std::cout << "\n\n";

    std::cout << "--- iterate C-style array ---\n";
    int arr[] = {5, 6, 7, 8};
    for (size_t i = 0; i < sizeof(arr) / sizeof(arr[0]); ++i) std::cout << arr[i] << ' ';
    std::cout << "\n\n";

    std::cout << "--- iterate std::array with index and range-for ---\n";
    std::array<int, 3> sa = {1, 2, 3};
    for (size_t i = 0; i < sa.size(); ++i) std::cout << sa[i] << ' ';
    std::cout << "\nrange-for: ";
    for (int &e : sa) std::cout << e << ' ';
    std::cout << "\n\n";

    std::cout << "Done.\n";
    return 0;
}
