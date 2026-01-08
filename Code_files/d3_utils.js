// Utility function to find top 5 substances
export function getTop5Substances(emissionsData) {
    // Summarize the emissions data
    const totalEmissions = d3.rollup(emissionsData, 
        v => d3.sum(v, d => +d.air_total_emission_kg), 
        d => d.substance_name);

    // Convert to array and sort by total emissions
    const emissionsArray = Array.from(totalEmissions, ([substance_name, total_emissions]) => ({substance_name, total_emissions}));

    // Identify the top 5 substances
    const top5Substances = emissionsArray
        .sort((a, b) => b.total_emissions - a.total_emissions)
        .slice(0, 5);

    // Combine the remaining substances into "Others"
    const othersTotal = emissionsArray
        .slice(5)
        .reduce((acc, curr) => acc + curr.total_emissions, 0);

    // Add "Others" if applicable
    if (othersTotal > 0) {
        top5Substances.push({substance_name: 'Others', total_emissions: othersTotal});
    }

    return top5Substances;
}
