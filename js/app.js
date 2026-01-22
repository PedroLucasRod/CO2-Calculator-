/**
 * App - Main application initialization and event handling
 * Runs when DOM is ready to set up the calculator and handle form submissions
 */
document.addEventListener('DOMContentLoaded', () => {
	/* ==================== INITIALIZATION ==================== */

	// Populate cities datalist for autocomplete
	CONFIG.populateDatalist();

	// Setup automatic distance filling when cities are selected
	CONFIG.setupDistanceAutofill();

	// Get form element
	const form = document.getElementById('calculator-form');
	const submitButton = form.querySelector('button[type="submit"]');

	if (!form) {
		console.error('Form element with id "calculator-form" not found');
		return;
	}

	console.log('✅ Calculadora inicializada!');

	/* ==================== FORM SUBMIT HANDLER ==================== */

	form.addEventListener('submit', (event) => {
		// Prevent default form submission behavior
		event.preventDefault();

		// Get form input elements
		const originInput = document.getElementById('origin');
		const destinationInput = document.getElementById('destination');
		const distanceInput = document.getElementById('distance');
		const transportRadios = document.querySelectorAll('input[name="transport"]');

		// Extract and trim values from form
		const origin = originInput.value.trim();
		const destination = destinationInput.value.trim();
		const distance = parseFloat(distanceInput.value);
		const transportMode = Array.from(transportRadios).find(r => r.checked)?.value || 'car';

		// Validate inputs
		if (!origin || !destination) {
			alert('⚠️ Por favor, preencha origem e destino.');
			return;
		}

		if (!distance || distance <= 0) {
			alert('⚠️ Por favor, insira uma distância válida maior que 0.');
			return;
		}

		// Show loading state in submit button
		UI.showLoading(submitButton);

		// Hide previous result sections
		UI.hideElement('results');
		UI.hideElement('comparison');
		UI.hideElement('credits');

		// Simulate processing with delay
		setTimeout(() => {
			try {
				/* ==================== CALCULATIONS ==================== */

				// Calculate emission for selected transport mode
				const selectedEmission = Calculator.calculateEmission(distance, transportMode);

				// Calculate car emission as baseline for comparison
				const carEmission = Calculator.calculateEmission(distance, 'car');

				// Calculate savings compared to car (if not already car)
				const savings = transportMode !== 'car'
					? Calculator.calculateSavings(selectedEmission, carEmission)
					: { savedKg: 0, percentage: 0 };

				// Calculate all transport modes for comparison view
				const allModes = Calculator.calculateAllModes(distance);

				// Calculate carbon credits needed
				const credits = Calculator.calculateCarbonCredits(selectedEmission);

				// Estimate credit prices
				const creditPrice = Calculator.estimateCreditPrice(credits);

				/* ==================== DATA OBJECTS ==================== */

				// Build results data object
				const resultsData = {
					origin: origin,
					destination: destination,
					distance: distance,
					emission: selectedEmission,
					mode: transportMode,
					savings: savings,
				};

				// Build credits data object
				const creditsData = {
					credits: credits,
					price: creditPrice,
				};

				/* ==================== RENDER AND DISPLAY RESULTS ==================== */

				// Render and inject results HTML
				const resultsContent = document.getElementById('results-content');
				if (resultsContent) {
					resultsContent.innerHTML = UI.renderResults(resultsData);
				}

				// Render and inject comparison HTML
				const comparisonContent = document.getElementById('comparison-content');
				if (comparisonContent) {
					comparisonContent.innerHTML = UI.renderComparison(allModes, transportMode);
				}

				// Render and inject carbon credits HTML
				const creditsContent = document.getElementById('credits-content');
				if (creditsContent) {
					creditsContent.innerHTML = UI.renderCarbonCredits(creditsData);
				}

				// Show all result sections
				UI.showElement('results');
				UI.showElement('comparison');
				UI.showElement('credits');

				// Smooth scroll to results section
				UI.scrollToElement('results');

				// Hide loading state
				UI.hideLoading(submitButton);

				console.log('✅ Cálculo concluído com sucesso', resultsData);

			} catch (error) {
				// Error handling
				console.error('❌ Erro ao calcular emissões:', error);
				alert('❌ Ocorreu um erro ao calcular as emissões. Tente novamente.');

				// Restore button to normal state
				UI.hideLoading(submitButton);
			}
		}, 1500); // 1500ms delay to simulate processing
	});
});