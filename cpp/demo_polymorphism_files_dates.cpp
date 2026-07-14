#include <chrono>
#include <ctime>
#include <fstream>
#include <iomanip>
#include <iostream>
#include <memory>
#include <sstream>
#include <string>
#include <vector>

// Demo: polymorphism + file I/O + timestamps

class Shape {
public:
    virtual ~Shape() = default;
    virtual std::string name() const = 0;
    virtual double area() const = 0;
    virtual std::string serialize() const = 0; // simple text serialization
};
class Rectangle : public Shape {
    double w, h;
public:
    Rectangle(double width, double height) : w(width), h(height) {}
    std::string name() const override { return "Rectangle"; }
    double area() const override { return w * h; }
    std::string serialize() const override {
        std::ostringstream ss;
        ss << "Rectangle " << w << ' ' << h;
        return ss.str();
    }
};

class Circle : public Shape {
    double r;
public:
    Circle(double radius) : r(radius) {}
    std::string name() const override { return "Circle"; }
    double area() const override { return 3.14159265358979323846 * r * r; }
    std::string serialize() const override {
        std::ostringstream ss;
        ss << "Circle " << r;
        return ss.str();
    }
};

// Get current local time as formatted string
std::string current_timestamp() {
    using namespace std::chrono;
    auto now = system_clock::now();
    std::time_t t = system_clock::to_time_t(now);
    std::tm local_tm;
#if defined(_MSC_VER)
    localtime_s(&local_tm, &t);
#else
    // portable fallback: use std::localtime and copy the result
    std::tm *tmp = std::localtime(&t);
    if (tmp) local_tm = *tmp;
    else local_tm = std::tm{};
#endif
    std::ostringstream ss;
    ss << std::put_time(&local_tm, "%Y-%m-%d %H:%M:%S");
    return ss.str();
}

int main() {
    // Polymorphism: store different shapes in a single collection
    std::vector<std::unique_ptr<Shape>> shapes;
    shapes.emplace_back(std::make_unique<Rectangle>(5.0, 3.0));
    shapes.emplace_back(std::make_unique<Circle>(2.5));
    shapes.emplace_back(std::make_unique<Rectangle>(8.5, 4.2));

    // Write shapes to a file with a timestamp header
    const std::string filename = "shapes_output.txt";
    std::ofstream out(filename);
    if (!out) {
        std::cerr << "Failed to open output file: " << filename << '\n';
        return 1;
    }

    out << "Shapes exported at: " << current_timestamp() << "\n";
    out << "Count: " << shapes.size() << "\n";

    for (const auto &s : shapes) {
        out << s->serialize() << " | area=" << std::fixed << std::setprecision(4) << s->area() << "\n";
    }
    out.close();

    std::cout << "Wrote " << shapes.size() << " shapes to " << filename << "\n";

    // Read the file back and print to console (demonstrates file I/O read)
    std::ifstream in(filename);
    if (!in) {
        std::cerr << "Failed to open input file: " << filename << '\n';
        return 1;
    }

    std::cout << "\n--- File contents (" << filename << ") ---\n";
    std::string line;
    while (std::getline(in, line)) {
        std::cout << line << '\n';
    }
    in.close();

    // Demonstrate parsing a simple serialized line back into an object (optional)
    std::cout << "\nParsing first shape line back into object...\n";
    std::ifstream in2(filename);
    // skip header lines
    std::getline(in2, line); // timestamp
    std::getline(in2, line); // count
    if (std::getline(in2, line)) {
        std::istringstream ss(line);
        std::string type;
        ss >> type;
        if (type == "Rectangle") {
            double w, h; ss >> w >> h;
            Rectangle r(w, h);
            std::cout << "Parsed: " << r.name() << " w=" << w << " h=" << h << " area=" << r.area() << '\n';
        } else if (type == "Circle") {
            double rad; ss >> rad;
            Circle c(rad);
            std::cout << "Parsed: " << c.name() << " r=" << rad << " area=" << c.area() << '\n';
        }
    }

    std::cout << "\nDemo complete.\n";
    return 0;
}
