/**
 * Calculator - Global object for CO2 emissions calculations
 * Provides methods to calculate emissions, compare transport modes, and estimate carbon credits
 */
const Calculator = {
    /**
     * Calculates CO2 emissions for a given distance and transport mode
     * @param {number} distanceKm - Distance in kilometers
     * @param {string} transportMode - Transport mode key (bicycle, car, bus, truck)
     * @returns {number} CO2 emissions in kg, rounded to 2 decimal places
     */
    calculateEmission(distanceKm, transportMode) {
        // Get emission factor for the transport mode
        const emissionFactor = CONFIG.EMISSION_FACTORS[transportMode];

        if (emissionFactor === undefined) {
            console.warn(`Transport mode "${transportMode}" not found in CONFIG`);
            return 0;
        }

        // Calculate emission: distance * emission factor per km
        const emission = distanceKm * emissionFactor;

        // Return rounded to 2 decimal places
        return Math.round(emission * 100) / 100;
    },

    /**
     * Calculates emissions for all transport modes and compares them to car baseline
     * @param {number} distanceKm - Distance in kilometers
     * @returns {Array<Object>} Array of emission objects sorted by lowest emissions
     *          Each object: {mode: 'car', label: 'Carro', emission: 12.5, percentageVsCar: 100}
     */
    calculateAllModes(distanceKm) {
        // Calculate baseline emission for car
        const carEmission = this.calculateEmission(distanceKm, 'car');

        // Array to store results
        const results = [];

        // Iterate through all transport modes
        for (const mode in CONFIG.EMISSION_FACTORS) {
            // Calculate emission for current mode
            const emission = this.calculateEmission(distanceKm, mode);

            // Calculate percentage compared to car (avoid division by zero)
            const percentageVsCar = carEmission > 0 
                ? Math.round((emission / carEmission) * 10000) / 100 
                : 0;

            // Add result object
            results.push({
                mode: mode,
                label: CONFIG.TRANSPORT_MODES[mode].label,
                icon: CONFIG.TRANSPORT_MODES[mode].icon,
                color: CONFIG.TRANSPORT_MODES[mode].color,
                emission: emission,
                percentageVsCar: percentageVsCar,
            });
        }

        // Sort by emission (lowest first)
        results.sort((a, b) => a.emission - b.emission);

        return results;
    },

    /**
     * Calculates CO2 savings compared to a baseline emission
     * @param {number} emission - Selected transport mode emission in kg
     * @param {number} baselineEmission - Baseline transport mode emission in kg (usually car)
     * @returns {Object} Object with savedKg and percentage: {savedKg: 5.5, percentage: 45}
     */
    calculateSavings(emission, baselineEmission) {
        // Calculate saved kg
        const savedKg = Math.round((baselineEmission - emission) * 100) / 100;

        // Calculate percentage saved (avoid division by zero)
        const percentage = baselineEmission > 0
            ? Math.round((savedKg / baselineEmission) * 10000) / 100
            : 0;

        return {
            savedKg: savedKg,
            percentage: percentage,
        };
    },

    /**
     * Calculates carbon credits equivalent for emissions
     * 1 credit = CONFIG.CARBON_CREDIT.KG_PER_CREDIT kg CO2
     * @param {number} emissionKg - Total emission in kilograms
     * @returns {number} Carbon credits, rounded to 4 decimal places
     */
    calculateCarbonCredits(emissionKg) {
        // Divide emission by kg per credit
        const credits = emissionKg / CONFIG.CARBON_CREDIT.KG_PER_CREDIT;

        // Return rounded to 4 decimal places
        return Math.round(credits * 10000) / 10000;
    },

    /**
     * Estimates the price range for carbon credits in Brazilian Reais
     * Uses min and max prices configured in CONFIG.CARBON_CREDIT
     * @param {number} credits - Number of carbon credits
     * @returns {Object} Price range object: {min: 50.5, max: 150.5, average: 100.5}
     *          All values rounded to 2 decimal places
     */
    estimateCreditPrice(credits) {
        // Get min and max prices from config
        const priceMin = CONFIG.CARBON_CREDIT.PRICE_MIN_BRL;
        const priceMax = CONFIG.CARBON_CREDIT.PRICE_MAX_BRL;

        // Calculate min price
        const minPrice = Math.round(credits * priceMin * 100) / 100;

        // Calculate max price
        const maxPrice = Math.round(credits * priceMax * 100) / 100;

        // Calculate average price
        const averagePrice = Math.round(((minPrice + maxPrice) / 2) * 100) / 100;

        return {
            min: minPrice,
            max: maxPrice,
            average: averagePrice,
        };
    },
};
