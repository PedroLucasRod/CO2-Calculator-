/**
 * UI - Global object with utilities and rendering helpers
 * - Uses CONFIG and Calculator globals
 * - Renders HTML strings (returned) which can be injected into the DOM
 */
const UI = {
	/* ==================== UTILITY METHODS ==================== */

	// Format number with given decimals using pt-BR locale and thousand separators
	formatNumber(number, decimals = 2) {
		if (typeof number !== 'number' || !isFinite(number)) return Number(0).toLocaleString('pt-BR', { minimumFractionDigits: decimals, maximumFractionDigits: decimals });
		return number.toLocaleString('pt-BR', { minimumFractionDigits: decimals, maximumFractionDigits: decimals });
	},

	// Format currency in Brazilian Reais "R$ 1.234,56"
	formatCurrency(value) {
		if (typeof value !== 'number' || !isFinite(value)) value = 0;
		return value.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
	},

	// Show element by id (remove hidden)
	showElement(elementId) {
		const el = document.getElementById(elementId);
		if (el) el.classList.remove('hidden');
	},

	// Hide element by id (add hidden)
	hideElement(elementId) {
		const el = document.getElementById(elementId);
		if (el) el.classList.add('hidden');
	},

	// Smooth scroll to element by id
	scrollToElement(elementId) {
		const el = document.getElementById(elementId);
		if (el) el.scrollIntoView({ behavior: 'smooth', block: 'center' });
	},

	/* ==================== RENDERING METHODS ==================== */

	/**
	 * renderResults(data)
	 * data: { origin, destination, distance, emission, mode, savings }
	 * Returns HTML string for results section consisting of small cards:
	 * - Route card
	 * - Distance card
	 * - Emission card
	 * - Transport card
	 * - Optional savings card
	 *
	 * BEM: results__card, results__card--type, results__card__title, results__card__value
	 */
	renderResults(data = {}) {
		const { origin = '', destination = '', distance = 0, emission = 0, mode = 'car', savings = null } = data;
		const modeMeta = CONFIG.TRANSPORT_MODES[mode] || { label: mode, icon: '', color: 'var(--primary)' };

		// Use CONFIG.CARBON_CREDIT.KG_PER_CREDIT for helper text consistency
		const kgPerCredit = CONFIG.CARBON_CREDIT.KG_PER_CREDIT;

		return `
			<div class="results__cards">
				<div class="results__card results__card--route">
					<div class="results__card__title">Rota</div>
					<div class="results__card__value">${origin} → ${destination}</div>
				</div>

				<div class="results__card results__card--distance">
					<div class="results__card__title">Distância</div>
					<div class="results__card__value">${this.formatNumber(distance, 0)} km</div>
				</div>

				<div class="results__card results__card--emission">
					<div class="results__card__title">Emissão de CO₂</div>
					<div class="results__card__value">🍃 ${this.formatNumber(emission, 2)} kg</div>
				</div>

				<div class="results__card results__card--transport" style="border-color: ${modeMeta.color}">
					<div class="results__card__title">Meio de Transporte</div>
					<div class="results__card__value">${modeMeta.icon} ${modeMeta.label}</div>
				</div>

				${savings && savings.savedKg > 0 ? `
					<div class="results__card results__card--savings">
						<div class="results__card__title">Economia vs Carro</div>
						<div class="results__card__value">✔ ${this.formatNumber(savings.savedKg, 2)} kg (${this.formatNumber(savings.percentage, 2)}%)</div>
					</div>
				` : ''}
				
				<div class="results__card results__card--credits">
					<div class="results__card__title">Créditos de Carbono</div>
					<div class="results__card__value">1 crédito = ${this.formatNumber(kgPerCredit, 0)} kg CO₂</div>
				</div>
			</div>
		`;
	},

	/**
	 * renderComparison(modesArray, selectedMode)
	 * modesArray: output of Calculator.calculateAllModes()
	 * Each item: { mode, label, icon, color, emission, percentageVsCar }
	 *
	 * Returns HTML with a list of comparison items and a tip box.
	 * - Uses class comparison__item and modifier comparison__item--selected when selected
	 * - Renders a progress bar whose width is (emission / maxEmission)*100
	 * - Color thresholds for bar (based on percentOfMax):
	 *     0-25% green, 25-75% yellow, 75-100% orange, >100% red
	 */
	renderComparison(modesArray = [], selectedMode = 'car') {
		if (!Array.isArray(modesArray) || modesArray.length === 0) return '<div class="comparison__empty">Nenhum dado para comparar</div>';

		// Find maximum emission to normalize progress bars
		const maxEmission = Math.max(...modesArray.map(m => m.emission)) || 1;

		const itemsHtml = modesArray.map(item => {
			const isSelected = item.mode === selectedMode;
			const widthPercent = (item.emission / maxEmission) * 100;
			let barColor = 'var(--primary)'; // default green

			if (widthPercent <= 25) barColor = '#10b981';          // green
			else if (widthPercent <= 75) barColor = '#f59e0b';     // yellow
			else if (widthPercent <= 100) barColor = '#fb923c';    // orange
			else barColor = '#ef4444';                             // red

			return `
				<div class="comparison__item ${isSelected ? 'comparison__item--selected' : ''}">
					<div class="comparison__item__head">
						<span class="comparison__item__icon" style="color:${item.color}">${item.icon}</span>
						<strong class="comparison__item__label">${item.label}</strong>
						${isSelected ? '<span class="comparison__item__badge">Selecionado</span>' : ''}
					</div>

					<div class="comparison__item__stats">
						<div class="comparison__item__emission">${this.formatNumber(item.emission, 2)} kg</div>
						<div class="comparison__item__percent">${this.formatNumber(item.percentageVsCar, 0)}% vs Carro</div>
					</div>

					<div class="comparison__item__bar">
						<div class="comparison__item__bar-inner" style="width:${this.formatNumber(widthPercent, 0)}%; background:${barColor};"></div>
					</div>
				</div>
			`;
		}).join('');

		// Tip box at the end
		const tipBox = `
			<div class="comparison__tip">
				Dica: escolher meios com menor emissão reduz sua pegada de carbono. Compare e considere compensar via créditos.
			</div>
		`;

		return `<div class="comparison__list">${itemsHtml}</div>${tipBox}`;
	},

	/**
	 * renderCarbonCredits(creditsData)
	 * creditsData: { credits, price: { min, max, average } }
	 * Returns HTML string with credits and estimated price cards and an action button.
	 */
	renderCarbonCredits(creditsData = {}) {
		const credits = creditsData.credits || 0;
		const price = creditsData.price || { min: 0, max: 0, average: 0 };
		const kgPerCredit = CONFIG.CARBON_CREDIT.KG_PER_CREDIT;

		return `
			<div class="credits__grid">
				<div class="credits__card credits__card--amount">
					<div class="credits__card__title">Créditos necessários</div>
					<div class="credits__card__value">${this.formatNumber(credits, 4)}</div>
					<div class="credits__card__helper">1 crédito = ${this.formatNumber(kgPerCredit, 0)} kg CO₂</div>
				</div>

				<div class="credits__card credits__card--price">
					<div class="credits__card__title">Estimativa de Preço</div>
					<div class="credits__card__value">${this.formatCurrency(price.average || 0)}</div>
					<div class="credits__card__range">Faixa: ${this.formatCurrency(price.min || 0)} - ${this.formatCurrency(price.max || 0)}</div>
				</div>
			</div>

			<div class="credits__info">
				<p>Créditos de carbono permitem compensar emissões investindo em projetos ambientais.</p>
				<button class="credits__btn">🛒 Compensar Emissões</button>
			</div>
		`;
	},

	/* ==================== LOADING HELPERS ==================== */

	// Show loading state in a button: save original text, disable, show spinner+text
	showLoading(buttonElement) {
		if (!buttonElement) return;
		// Save original text if not already saved
		if (!buttonElement.dataset.originalText) {
			buttonElement.dataset.originalText = buttonElement.innerHTML;
		}
		buttonElement.disabled = true;
		buttonElement.innerHTML = `<span class="spinner" aria-hidden="true"></span> Calculando...`;
	},

	// Restore button original state
	hideLoading(buttonElement) {
		if (!buttonElement) return;
		buttonElement.disabled = false;
		if (buttonElement.dataset.originalText) {
			buttonElement.innerHTML = buttonElement.dataset.originalText;
			delete buttonElement.dataset.originalText;
		}
	},
};
