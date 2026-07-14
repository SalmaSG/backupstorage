#include <iostream>
#include <array>
#include <vector>
#include <algorithm>

// Simple helper to print a C-style array
void print_c_array(const int* arr, size_t n) {
    for (size_t i = 0; i < n; ++i) std::cout << arr[i] << (i + 1 < n ? ", " : "\n");
}

// Print std::array
template <size_t N>
void print_std_array(const std::array<int, N>& a) {
    for (size_t i = 0; i < N; ++i) std::cout << a[i] << (i + 1 < N ? ", " : "\n");
}

// Print std::vector
void print_vector(const std::vector<int>& v) {
    for (size_t i = 0; i < v.size(); ++i) std::cout << v[i] << (i + 1 < v.size() ? ", " : "\n");
}

int sum_c_array(const int* arr, size_t n) {
    int s = 0;
    for (size_t i = 0; i < n; ++i) s += arr[i];
    return s;
}

int main() {
    std::cout << "--- C-style arrays ---\n";
    int a[] = {1, 2, 3, 4, 5};
    size_t an = sizeof(a) / sizeof(a[0]);
    print_c_array(a, an);
    std::cout << "sum = " << sum_c_array(a, an) << "\n\n";

    std::cout << "--- std::array ---\n";
    std::array<int, 5> sa = {5, 4, 3, 2, 1};
    print_std_array(sa);
    std::sort(sa.begin(), sa.end());
    std::cout << "sorted: "; print_std_array(sa);
    std::cout << "size() = " << sa.size() << "\n\n";

    std::cout << "--- std::vector (dynamic) ---\n";
    std::vector<int> v = {10, 20, 30};
    v.push_back(40);
    print_vector(v);
    std::cout << "pop back -> "; v.pop_back(); print_vector(v);
    std::cout << "range-for: ";
    for (int x : v) std::cout << x << " ";
    std::cout << "\n\n";

    std::cout << "--- multi-dimensional arrays ---\n";
    int m[2][3] = {{1,2,3},{4,5,6}};
    for (int i = 0; i < 2; ++i) {
        for (int j = 0; j < 3; ++j) std::cout << m[i][j] << (j+1<3?" ":"\n");
    }
    std::cout << "vector of vectors: \n";
    std::vector<std::vector<int>> vv = {{7,8},{9,10,11}};
    for (const auto& row : vv) {
        for (int x : row) std::cout << x << " ";
        std::cout << "\n";
    }

    std::cout << "\n--- other notes ---\n";
    std::cout << "- Use C-style arrays for interoperability or tiny fixed buffers.\n";
    std::cout << "- Prefer std::array for fixed-size safety and std::vector for dynamic arrays.\n";

    return 0;
}
