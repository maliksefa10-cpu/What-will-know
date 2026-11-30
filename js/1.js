const lagu = ["ICDD", "Ilyfar"];
lagu.splice(1, 0, "keysmakesmusic");
lagu.push("One direction");
console.log("lagu:", lagu.join(" "));

lagu.shift();
console.log("hasil akhir:", lagu.join(" "));