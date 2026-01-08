function factorial(n) {
	let res = 1;
	for (let i = 1; i <= n; i++) {
		res = res * i;
	}
	return res;
}

// Exemple de test
console.log(factorial(5)); // Output attendu : 120
