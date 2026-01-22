/**
 * RoutesDB - Global object containing Brazilian city routes and distance data
 * Provides methods to retrieve cities and calculate distances between them
 */
const RoutesDB = {
    /**
     * Array of route objects with origin, destination, and distance in kilometers
     * Includes major Brazilian capital-to-capital connections and popular routes
     */
    routes: [
        // São Paulo connections
        { origin: 'São Paulo, SP', destination: 'Rio de Janeiro, RJ', distanceKm: 430 },
        { origin: 'São Paulo, SP', destination: 'Brasília, DF', distanceKm: 1016 },
        { origin: 'São Paulo, SP', destination: 'Belo Horizonte, MG', distanceKm: 586 },
        { origin: 'São Paulo, SP', destination: 'Curitiba, PR', distanceKm: 408 },
        { origin: 'São Paulo, SP', destination: 'Salvador, BA', distanceKm: 1932 },
        { origin: 'São Paulo, SP', destination: 'Fortaleza, CE', distanceKm: 2714 },
        { origin: 'São Paulo, SP', destination: 'Recife, PE', distanceKm: 2577 },
        { origin: 'São Paulo, SP', destination: 'Manaus, AM', distanceKm: 3847 },
        { origin: 'São Paulo, SP', destination: 'Belém, PA', distanceKm: 3253 },
        { origin: 'São Paulo, SP', destination: 'Porto Alegre, RS', distanceKm: 1608 },

        // Rio de Janeiro connections
        { origin: 'Rio de Janeiro, RJ', destination: 'Brasília, DF', distanceKm: 1148 },
        { origin: 'Rio de Janeiro, RJ', destination: 'Belo Horizonte, MG', distanceKm: 452 },
        { origin: 'Rio de Janeiro, RJ', destination: 'Salvador, BA', distanceKm: 1616 },
        { origin: 'Rio de Janeiro, RJ', destination: 'Curitiba, PR', distanceKm: 815 },
        { origin: 'Rio de Janeiro, RJ', destination: 'Fortaleza, CE', distanceKm: 2842 },
        { origin: 'Rio de Janeiro, RJ', destination: 'Manaus, AM', distanceKm: 3976 },

        // Brasília connections
        { origin: 'Brasília, DF', destination: 'Belo Horizonte, MG', distanceKm: 662 },
        { origin: 'Brasília, DF', destination: 'Salvador, BA', distanceKm: 1632 },
        { origin: 'Brasília, DF', destination: 'Goiânia, GO', distanceKm: 209 },
        { origin: 'Brasília, DF', destination: 'Cuiabá, MT', distanceKm: 926 },

        // Belo Horizonte connections
        { origin: 'Belo Horizonte, MG', destination: 'Salvador, BA', distanceKm: 1187 },
        { origin: 'Belo Horizonte, MG', destination: 'Curitiba, PR', distanceKm: 927 },
        { origin: 'Belo Horizonte, MG', destination: 'Brasília, DF', distanceKm: 662 },

        // Southern connections
        { origin: 'Curitiba, PR', destination: 'Porto Alegre, RS', distanceKm: 710 },
        { origin: 'Curitiba, PR', destination: 'Salvador, BA', distanceKm: 2360 },
        { origin: 'Porto Alegre, RS', destination: 'Salvador, BA', distanceKm: 2769 },

        // Northeast connections
        { origin: 'Salvador, BA', destination: 'Fortaleza, CE', distanceKm: 1293 },
        { origin: 'Salvador, BA', destination: 'Recife, PE', distanceKm: 839 },
        { origin: 'Fortaleza, CE', destination: 'Recife, PE', distanceKm: 1033 },
        { origin: 'Fortaleza, CE', destination: 'Manaus, AM', distanceKm: 2797 },

        // Northern connections
        { origin: 'Belém, PA', destination: 'Manaus, AM', distanceKm: 1453 },
        { origin: 'Brasília, DF', destination: 'Palmas, TO', distanceKm: 787 },

        // Additional popular routes
        { origin: 'Goiânia, GO', destination: 'Brasília, DF', distanceKm: 209 },
        { origin: 'Cuiabá, MT', destination: 'Brasília, DF', distanceKm: 926 },
        { origin: 'São Paulo, SP', destination: 'Campinas, SP', distanceKm: 99 },
        { origin: 'Rio de Janeiro, RJ', destination: 'Niterói, RJ', distanceKm: 13 },
    ],

    /**
     * Retrieves all unique cities from the routes database
     * @returns {Array<string>} Sorted array of unique city names with states
     */
    getAllCities() {
        const cities = new Set();

        // Extract all unique cities from routes
        this.routes.forEach(route => {
            cities.add(route.origin);
            cities.add(route.destination);
        });

        // Convert to array and sort alphabetically
        return Array.from(cities).sort();
    },

    /**
     * Finds the distance between two cities
     * Searches in both directions and normalizes input for case-insensitive comparison
     * @param {string} origin - Origin city name (with or without state)
     * @param {string} destination - Destination city name (with or without state)
     * @returns {number|null} Distance in kilometers, or null if route not found
     */
    findDistance(origin, destination) {
        // Normalize inputs: trim whitespace and convert to lowercase
        const normalizedOrigin = origin.trim().toLowerCase();
        const normalizedDestination = destination.trim().toLowerCase();

        // Search for route in both directions
        for (const route of this.routes) {
            const routeOrigin = route.origin.toLowerCase();
            const routeDestination = route.destination.toLowerCase();

            // Check origin -> destination
            if (routeOrigin === normalizedOrigin && routeDestination === normalizedDestination) {
                return route.distanceKm;
            }

            // Check destination -> origin (reverse direction)
            if (routeOrigin === normalizedDestination && routeDestination === normalizedOrigin) {
                return route.distanceKm;
            }
        }

        // Route not found
        return null;
    },
};
