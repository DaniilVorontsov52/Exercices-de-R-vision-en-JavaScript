function findMax(a, b) {
	let num1 = a;
	let num2 = b;
	if (num1 > num2) {
		return num1;
	} else {
		return num2;
	}
}

// Exemple de test
console.log(findMax(10, 15)); // Output attendu : 15

