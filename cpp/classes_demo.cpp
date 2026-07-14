#include <iostream>
#include <string>

class Rectangle {
private:
    double width;
    double height;

public:
    // Constructor
    Rectangle(double w, double h)
        : width(w), height(h) {}

    // Getter methods
    double getWidth() const {
        return width;
    }

    double getHeight() const {
        return height;
    }

    // Setter methods
    void setWidth(double w) {
        if (w >= 0) {
            width = w;
        }
    }

    void setHeight(double h) {
        if (h >= 0) {
            height = h;
        }
    }

    // Compute area and perimeter
    double area() const {
        return width * height;
    }

    double perimeter() const {
        return 2 * (width + height);
    }
};

int main() {
    Rectangle rect(5.0, 3.0);

    std::cout << "Rectangle width: " << rect.getWidth() << "\n";
    std::cout << "Rectangle height: " << rect.getHeight() << "\n";
    std::cout << "Area: " << rect.area() << "\n";
    std::cout << "Perimeter: " << rect.perimeter() << "\n";

    rect.setWidth(8.5);
    rect.setHeight(4.2);

    std::cout << "\nAfter resizing:\n";
    std::cout << "Rectangle width: " << rect.getWidth() << "\n";
    std::cout << "Rectangle height: " << rect.getHeight() << "\n";
    std::cout << "Area: " << rect.area() << "\n";
    std::cout << "Perimeter: " << rect.perimeter() << "\n";

    return 0;
}
