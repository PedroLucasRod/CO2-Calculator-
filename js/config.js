/**
 * CONFIG - Global configuration object for CO2 emissions calculator
 * Contains emission factors, transport modes, carbon credit data, and initialization methods
 */
const CONFIG = {
    /**
     * Emission factors in kg CO2 per kilometer for each transport mode
     * Based on average emissions data
     */
    EMISSION_FACTORS: {
        bicycle: 0,
        car: 0.12,
        bus: 0.089,
        truck: 0.96,
    },

    /**
     * Transport mode metadata including labels, emojis, and UI colors
     * Used for form rendering and result display
     */
    TRANSPORT_MODES: {
        bicycle: {
            label: 'Bicicleta',
            icon: '🚲',
            color: '#3b82f6', // Blue
        },
        car: {
            label: 'Carro',
            icon: '🚗',
            color: '#ef4444', // Red
        },
        bus: {
            label: 'Ônibus',
            icon: '🚌',
            color: '#f59e0b', // Amber
        },
        truck: {
            label: 'Caminhão',
            icon: '🚚',
            color: '#8b5cf6', // Purple
        },
    },

    /**
     * Carbon credit configuration
     * Used for calculating offset costs and credit equivalents
     */
    CARBON_CREDIT: {
        KG_PER_CREDIT: 1000,
        PRICE_MIN_BRL: 50,
        PRICE_MAX_BRL: 150,
    },

    /**
     * Populates the cities datalist with all available cities from RoutesDB
     * Creates and appends option elements for autocomplete functionality
     */
    populateDatalist() {
        // Get all unique cities from routes database
        const cities = RoutesDB.getAllCities();

        // Get datalist element
        const datalist = document.getElementById('cities-list');

        if (!datalist) {
            console.warn('Datalist element with id "cities-list" not found');
            return;
        }

        // Clear existing options
        datalist.innerHTML = '';

        // Create and append option elements for each city
        cities.forEach(city => {
            const option = document.createElement('option');
            option.value = city;
            datalist.appendChild(option);
        });

        console.log(`Populated datalist with ${cities.length} cities`);
    },

    /**
     * Sets up automatic distance autofill and manual distance toggle
     * Listens to origin/destination changes and updates distance input
     * Allows manual distance entry via checkbox
     */
    setupDistanceAutofill() {
        // Get form elements
        const originInput = document.getElementById('origin');
        const destinationInput = document.getElementById('destination');
        const distanceInput = document.getElementById('distance');
        const manualCheckbox = document.getElementById('manual-distance');
        const helperText = document.querySelector('.calculator-form__helper');

        if (!originInput || !destinationInput || !distanceInput || !manualCheckbox || !helperText) {
            console.warn('Required form elements for distance autofill not found');
            return;
        }

        /**
         * Helper function to attempt autofill distance
         */
        const attemptAutofill = () => {
            const origin = originInput.value.trim();
            const destination = destinationInput.value.trim();

            // Only attempt if both cities are filled
            if (origin && destination) {
                const distance = RoutesDB.findDistance(origin, destination);

                if (distance !== null) {
                    // Distance found - fill input and lock it
                    distanceInput.value = distance;
                    distanceInput.readOnly = true;
                    helperText.textContent = '✓ Distância preenchida automaticamente';
                    helperText.style.color = 'var(--primary)';
                    manualCheckbox.checked = false;
                } else {
                    // Distance not found - clear and suggest manual entry
                    distanceInput.value = '';
                    distanceInput.readOnly = true;
                    helperText.textContent = '⚠️ Rota não encontrada. Ative "inserir distância manualmente" para continuar';
                    helperText.style.color = 'var(--warning)';
                }
            } else {
                // Both cities not filled
                distanceInput.value = '';
                distanceInput.readOnly = true;
                helperText.textContent = 'A distância será preenchida automaticamente';
                helperText.style.color = 'var(--text-light)';
            }
        };

        // Listen to changes on origin and destination inputs
        originInput.addEventListener('change', attemptAutofill);
        destinationInput.addEventListener('change', attemptAutofill);

        // Listen to manual distance checkbox
        manualCheckbox.addEventListener('change', (event) => {
            if (event.target.checked) {
                // Enable manual distance entry
                distanceInput.readOnly = false;
                distanceInput.value = '';
                helperText.textContent = 'Digite a distância manualmente';
                helperText.style.color = 'var(--text-light)';
                distanceInput.focus();
            } else {
                // Disable manual entry and try autofill again
                distanceInput.readOnly = true;
                attemptAutofill();
            }
        });

        console.log('Distance autofill setup complete');
    },
};
