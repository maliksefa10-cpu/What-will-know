const orang = ["Budi", "Siti"];
orang.unshift("Roni");
orang.push("Dewi");
console.log("Orang:", orang.join(" "));

orang.shift();
console.log("hasil akhir:", orang.join(" "));