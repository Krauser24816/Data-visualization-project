import { getTop5Substances } from './d3_utils.js';

// Helper function to extract valid numbers from concatenated string
function parseEmissionValue(value) {
    let parsedValues = value.split(/[^\d.]+/).filter(Boolean).map(Number);
    return parsedValues.length > 0 ? d3.sum(parsedValues) : 0;
}

// Function to create the stacked area graph
export function createStackedAreaChart(emissionsData) {
    const margin = { top: 20, right: 200, bottom: 50, left: 50 },
          width = 960 - margin.left - margin.right,
          height = 400 - margin.top - margin.bottom;

    const svg = d3.select('#stackedArea')
                  .append('svg')
                  .attr('width', width + margin.left + margin.right)
                  .attr('height', height + margin.top + margin.bottom)
                  .append('g')
                  .attr('transform', `translate(${margin.left},${margin.top})`);

    const top5Substances = getTop5Substances(emissionsData);

    const filteredData = emissionsData.filter(d => top5Substances.map(s => s.substance_name).includes(d.substance_name));

    const yearSubstanceGroup = d3.group(filteredData, d => +d.starting_year, d => d.substance_name);

    const years = Array.from(yearSubstanceGroup.keys());
    const stackData = years.map(year => {
        const entry = { year: +year };
        top5Substances.forEach(substance => {
            const emissionValue = yearSubstanceGroup.get(year)?.get(substance.substance_name)?.reduce((acc, d) => {
                return acc + parseEmissionValue(d.air_total_emission_kg);
            }, 0);
            entry[substance.substance_name] = emissionValue || 0;
        });
        return entry;
    });

    const stack = d3.stack()
                    .keys(top5Substances.map(d => d.substance_name))
                    .order(d3.stackOrderNone)
                    .offset(d3.stackOffsetNone);

    const series = stack(stackData);

    const x = d3.scaleTime()
                .domain(d3.extent(stackData, d => d.year))
                .range([0, width]);

    const y = d3.scaleLinear()
                .domain([0, d3.max(series, d => d3.max(d, d => d[1]))])
                .range([height, 0]);

    const color = d3.scaleOrdinal(d3.schemeSet2)
                    .domain(top5Substances.map(d => d.substance_name));

    const area = d3.area()
                   .x(d => x(d.data.year))
                   .y0(d => y(d[0]))
                   .y1(d => y(d[1]));

    const tooltip = d3.select("body").append("div")
                      .attr("class", "tooltip")
                      .style("display", "none");

    svg.selectAll('.area')
       .data(series)
       .enter()
       .append('path')
       .attr('class', 'area')
       .attr('d', area)
       .style('fill', d => color(d.key))
       .style('opacity', 0.8)
       .on("mouseover", function(event, d) {
           d3.select(this).style("opacity", 1).style("stroke", "black").style("stroke-width", 1.5);
           tooltip.style("display", "block")
                  .html(`<strong>${d.key}</strong>`);
       })
       .on("mousemove", function(event) {
           tooltip.style("left", `${event.pageX + 10}px`)
                  .style("top", `${event.pageY - 30}px`);
       })
       .on("mouseout", function() {
           d3.select(this).style("opacity", 0.8).style("stroke", "none");
           tooltip.style("display", "none");
       });

    svg.append('g')
       .attr('class', 'x-axis')
       .attr('transform', `translate(0,${height})`)
       .call(d3.axisBottom(x).tickFormat(d3.format("d")));

    svg.append('g')
       .attr('class', 'y-axis')
       .call(d3.axisLeft(y));

    // Adjust the legend box position to be closer to the graph
    const legendBox = svg.append("g")
    .attr("class", "legend-box")
    .attr("transform", `translate(${width - 100}, 20)`); // Adjusting to move it left


    const legend = legendBox.selectAll('.legend')
                            .data(top5Substances)
                            .enter()
                            .append('g')
                            .attr('class', 'legend')
                            .attr('transform', (d, i) => `translate(0, ${i * 20})`);

    // Draw color boxes for the legend
    legend.append('rect')
          .attr('width', 18)
          .attr('height', 18)
          .style('fill', d => color(d.substance_name))
          .style('stroke', '#333');

    // Add labels for the legend
    legend.append('text')
          .attr('x', 25)
          .attr('y', 9)
          .attr('dy', '0.35em')
          .text(d => d.substance_name)
          .style('font-size', '12px');
}

function downloadStackedAreaChart() {
    const svgElement = document.querySelector('#stackedArea svg');
    const serializer = new XMLSerializer();
    const svgString = serializer.serializeToString(svgElement);
    
    const canvas = document.createElement("canvas");
    const context = canvas.getContext("2d");

    const width = svgElement.getBoundingClientRect().width;
    const height = svgElement.getBoundingClientRect().height;
    canvas.width = width * 2; // double the size for high quality
    canvas.height = height * 2;
    context.scale(2, 2); // scale canvas to make the image high quality

    const img = new Image();
    const svgBlob = new Blob([svgString], { type: "image/svg+xml;charset=utf-8" });
    const url = URL.createObjectURL(svgBlob);

    img.onload = function () {
        context.drawImage(img, 0, 0);
        URL.revokeObjectURL(url);
        const imgURI = canvas.toDataURL("image/png").replace("image/png", "image/octet-stream");

        const downloadLink = document.createElement("a");
        downloadLink.href = imgURI;
        downloadLink.download = "stacked_area_chart.png";
        document.body.appendChild(downloadLink);
        downloadLink.click();
        document.body.removeChild(downloadLink);
    };

    img.src = url;
}

// Attach the function to the global window object
window.downloadStackedAreaChart = downloadStackedAreaChart;
