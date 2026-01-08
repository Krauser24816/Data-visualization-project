// import { actGeoJSON } from './d3_load_data.js';

// export function drawChoroplethMap(coData) {
//     const width = 600;
//     const height = 400;

//     const svg = d3.select("#pollutantMaps")
//         .append("svg")
//         .attr("width", width)
//         .attr("height", height)
//         .style("background-color", "#ddd"); // Light background to verify fill colors

//     // Adjust the projection for better fit (may require further fine-tuning)
//     const projection = d3.geoMercator()
//         .center([149.12, -35.3]) // Adjusted center for better alignment
//         .scale(15000) // Adjusted scale for better fit
//         .translate([width / 2, height / 2]);

//     const path = d3.geoPath().projection(projection);

//     // Normalize area names for matching
//     function normalizeName(name) {
//         return name
//             .toLowerCase()
//             .replace(/\(.*\)/g, '')
//             .replace(/ - |,|\/|\(|\)/g, ' ')
//             .replace(/\b(east|west|north|south)\b/g, '')
//             .replace(/\bmigratory offshore shipping\b/, '')
//             .replace(/\bno usual address\b/, '')
//             .replace(/\s+/g, ' ')
//             .trim();
//     }

//     // Prepare CO data with normalized names as keys
//     const totalCO = {};
//     coData.forEach(d => {
//         const area = normalizeName(d.Name);
//         const coValue = +d.CO;
//         if (!totalCO[area]) {
//             totalCO[area] = 0;
//         }
//         totalCO[area] += coValue;
//     });

//     // console.log("Normalized CO data area names and values:", totalCO);

//     // Set up color scale based on CO values
//     const maxCO = d3.max(Object.values(totalCO)) || 1; // Fallback to 1 if maxCO is undefined
//     const colorScale = d3.scaleSequential(d3.interpolateBlues)
//         .domain([0, maxCO]);

//     console.log("Color Scale Domain:", colorScale.domain());
//     console.log("Color for CO=0:", colorScale(0));
//     console.log("Color for CO=maxCO:", colorScale(maxCO));

//     // Filter GeoJSON features to include only the three relevant areas
//     const filteredFeatures = actGeoJSON.features.filter(d => {
//         const normalizedSA2 = normalizeName(d.properties.SA2_NAME21);
//         const normalizedSA3 = normalizeName(d.properties.SA3_NAME21);
//         return ["florey", "monash", "civic"].includes(normalizedSA2) || ["florey", "monash", "civic"].includes(normalizedSA3);
//     });

//     // Draw the map with color fill based on CO data
//     svg.selectAll("path")
//         .data(filteredFeatures)
//         .enter().append("path")
//         .attr("d", d => {
//             // console.log("Path data for area:", d.properties.SA2_NAME21 || d.properties.SA3_NAME21, path(d));
//             return path(d);
//         })
//         .attr("fill", d => {
//             const sa2Name = normalizeName(d.properties.SA2_NAME21);
//             const sa3Name = normalizeName(d.properties.SA3_NAME21);
//             const coSum = totalCO[sa2Name] || totalCO[sa3Name];

//             // Debug: Log each feature's fill color
//             if (coSum !== undefined) {
//                 console.log(`Setting color for ${sa2Name || sa3Name} with CO=${coSum}:`, colorScale(coSum));
//                 return colorScale(coSum);
//             } else {
//                 console.log(`No data for area: ${sa2Name} or ${sa3Name}, setting fill to grey.`);
//                 return "#ccc";
//             }
//         })
//         .attr("stroke", "#fff") // Bright stroke color for visibility
//         .attr("stroke-width", 1);

//     // Legend configuration
//     const legendWidth = 300;
//     const legendHeight = 10;

//     const legend = svg.append("g")
//         .attr("transform", `translate(${width / 2 - legendWidth / 2}, ${height - 30})`);

//     const legendScale = d3.scaleLinear()
//         .domain([0, maxCO])
//         .range([0, legendWidth]);

//     const legendAxis = d3.axisBottom(legendScale)
//         .ticks(5)
//         .tickFormat(d => d.toFixed(2));

//     console.log("Legend scale domain:", legendScale.domain());

//     legend.selectAll("rect")
//         .data(colorScale.ticks(9).map((t, i, n) => ({
//             color: colorScale(t),
//             domain: [t, n[i + 1] || maxCO]
//         })))
//         .enter().append("rect")
//         .attr("x", d => legendScale(d.domain[0]))
//         .attr("width", d => Math.max(0, legendScale(d.domain[1]) - legendScale(d.domain[0])))
//         .attr("height", legendHeight)
//         .attr("fill", d => d.color);

//     legend.append("g")
//         .attr("transform", `translate(0, ${legendHeight})`)
//         .call(legendAxis);
// }


import { actGeoJSON } from './d3_load_data.js';

export function drawChoroplethMap(coData) {
    const width = 600;
    const height = 400;

    const svg = d3.select("#pollutantMaps")
        .append("svg")
        .attr("width", width)
        .attr("height", height)
        .style("background-color", "#ddd"); // Light background to verify fill colors

    // Adjust the projection for better fit
    // const projection = d3.geoMercator()
    //     .center([149.12, -35.3]) // Adjusted center
    //     .scale(16000) // Slightly increased scale for better fit
    //     .translate([width / 2, height / 2]);

    const projection = d3.geoAlbers()
    .center([149.12, -35.3])
    .rotate([0, 0])
    .parallels([-36, -34])
    .scale(15000)
    .translate([width / 2, height / 2]);


    const path = d3.geoPath().projection(projection);

    // Normalize area names for matching
    function normalizeName(name) {
        return name
            .toLowerCase()
            .replace(/\(.*\)/g, '')
            .replace(/ - |,|\/|\(|\)/g, ' ')
            .replace(/\b(east|west|north|south)\b/g, '')
            .replace(/\bmigratory offshore shipping\b/, '')
            .replace(/\bno usual address\b/, '')
            .replace(/\s+/g, ' ')
            .trim();
    }

    // Prepare CO data with normalized names as keys
    const totalCO = {};
    coData.forEach(d => {
        const area = normalizeName(d.Name);
        const coValue = +d.CO;
        if (!totalCO[area]) {
            totalCO[area] = 0;
        }
        totalCO[area] += coValue;
    });

    // Set up color scale based on CO values
    const maxCO = d3.max(Object.values(totalCO)) || 1; // Fallback to 1 if maxCO is undefined
    const colorScale = d3.scaleSequential(d3.interpolateBlues)
        .domain([0, maxCO]);

    // Filter GeoJSON features to include only the three relevant areas
    const filteredFeatures = actGeoJSON.features.filter(d => {
        const normalizedSA2 = normalizeName(d.properties.SA2_NAME21);
        const normalizedSA3 = normalizeName(d.properties.SA3_NAME21);
        return ["civic", "monash", "florey"].includes(normalizedSA2) || ["civic", "monash", "florey"].includes(normalizedSA3);
    });

    console.log('filteredFeatures', filteredFeatures)

    // Draw the map with color fill based on CO data
    svg.selectAll("path")
        .data(filteredFeatures)
        .enter().append("path")
        .attr("d", d => {
            const pathData = path(d);
            // console.log("Path data for area:", d.properties.SA2_NAME21 || d.properties.SA3_NAME21, pathData);
            return pathData;
        })
        .attr("fill", d => {
            const sa2Name = normalizeName(d.properties.SA2_NAME21);
            const sa3Name = normalizeName(d.properties.SA3_NAME21);
            const coSum = totalCO[sa2Name] || totalCO[sa3Name];
            console.log(`Area: ${sa2Name || sa3Name}, CO Sum: ${coSum}, Color: ${coSum !== undefined ? colorScale(coSum) : "#ccc"}`);

            if (coSum !== undefined) {
                return colorScale(coSum);
            } else {
                return "#ccc";
            }
        })
        .attr("stroke", "#fff")
        .attr("stroke-width", 1);

    // Legend configuration
    const legendWidth = 300;
    const legendHeight = 10;

    const legend = svg.append("g")
        .attr("transform", `translate(${width / 2 - legendWidth / 2}, ${height - 30})`);

    const legendScale = d3.scaleLinear()
        .domain([0, maxCO])
        .range([0, legendWidth]);

    const legendAxis = d3.axisBottom(legendScale)
        .ticks(5)
        .tickFormat(d => d.toFixed(2));

    legend.selectAll("rect")
        .data(colorScale.ticks(9).map((t, i, n) => ({
            color: colorScale(t),
            domain: [t, n[i + 1] || maxCO]
        })))
        .enter().append("rect")
        .attr("x", d => legendScale(d.domain[0]))
        .attr("width", d => Math.max(0, legendScale(d.domain[1]) - legendScale(d.domain[0])))
        .attr("height", legendHeight)
        .attr("fill", d => d.color);

    legend.append("g")
        .attr("transform", `translate(0, ${legendHeight})`)
        .call(legendAxis);
}
