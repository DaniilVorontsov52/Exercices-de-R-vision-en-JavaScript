function printMultiples(n) {
	let res = [];
	for (let i = 3; i <= n; i += 3) {
		res.push(i);
	}
	return res.join(", ");
}

// Exemple de test
console.log(printMultiples(10)); // Output attendu : 3, 6, 9
