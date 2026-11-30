const tas = ["Pedang Kayu", "Perisai Besi"];
tas.unshift("Potion Darah");
tas.splice(2, 0, "Busur Panah");
console.log("Tas:", tas.join(" "));

tas.pop();
console.log("hasil akhir:", tas.join(" "));