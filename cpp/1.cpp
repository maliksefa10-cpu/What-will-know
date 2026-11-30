#include <iostream>
#include <vector>
#include <string>
using namespace std;

int main() {
    vector<string> lagu = {"ICDD", "Ilyfar"};
    cout << "lagu: ";
    lagu.insert(lagu.begin() + 1, "keysmakesmusic");
    lagu.push_back("One direction");
    for (string l : lagu) {
        cout << l << " ";
    }
    cout << endl;
    lagu.erase(lagu.begin());
    cout << "hasil akhir: ";
    for (string l : lagu) {
        cout << l << " ";
    }
    cout << endl;
    return 0;
}