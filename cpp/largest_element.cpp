#include <iostream>
using namespace std;

int main() {
    int n;
    cout << "Enter number of elements: ";
    if (!(cin >> n) || n <= 0) {
        cout << "Please enter a positive number.\n";
        return 1;
    }

    int largest;
    int value;

    cout << "Enter " << n << " integers:\n";
    if (!(cin >> largest)) {
        cout << "Invalid input.\n";
        return 1;
    }

    for (int i = 1; i < n; ++i) {
        if (!(cin >> value)) {
            cout << "Invalid input.\n";
            return 1;
        }
        if (value > largest) {
            largest = value;
        }
    }

    cout << "The largest element is: " << largest << "\n";
    return 0;
}
