function printNumbers(n) {
	let res = "";
	for (let i = 1; i <= n; i++) {
		res += i;
		if (i < n) {
			res += ", ";
		}
	}
	return res;
}

// Exemple de test
console.log(printNumbers(5)); // Output attendu : 1, 2, 3, 4, 5
