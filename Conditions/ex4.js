function numberType(num) {
	if (num > 0) {
		return "positif";
	} else if (num < 0) {
		return "Négatif";
	} else {
		return "nul";
	}
}

// Exemple de test
console.log(numberType(-5)); // Output attendu : "Négatif"
