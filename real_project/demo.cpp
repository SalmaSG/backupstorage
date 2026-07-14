#include <iostream>
#include <string>
using namespace std;

int main() {
    string s1, s2, s3;

    cout << "Enter First Name: ";
    cin >> s1;

    cout << "Enter Last Name: ";
    cin >> s2;

    s3 = s1 + " " + s2;

    cout << "Full Name: " << s3 << endl;

    return 0;
}