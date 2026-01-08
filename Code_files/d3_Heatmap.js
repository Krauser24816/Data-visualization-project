// File: d3_HeatMap.js

export function createHeatMap(temperatureData) {
    const margin = { top: 30, right: 20, bottom: 50, left: 50 };
    const width = 800 - margin.left - margin.right;
    const height = 400 - margin.top - margin.bottom;

    d3.select("#heatmap").selectAll("*").remove();

    const svg = d3.select("#heatmap")
        .append("svg")
        .attr("width", width + margin.left + margin.right)
        .attr("height", height + margin.top + margin.bottom)
        .append("g")
        .attr("transform", `translate(${margin.left}, ${margin.top})`);

    const monthNames = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

    const processedData = d3.rollup(
        temperatureData,
        v => ({
            max: d3.max(v, d => +d['Maximum temperature (Degree C)']),
            mean: d3.mean(v, d => +d['Maximum temperature (Degree C)']),
            median: d3.median(v, d => +d['Maximum temperature (Degree C)']),
            mode: d3.mode(v, d => +d['Maximum temperature (Degree C)']) // Custom mode function may be needed
        }),
        d => +d.Year,
        d => monthNames[+d.Month - 1]
    );

    const years = Array.from(processedData.keys()).sort();
    const months = monthNames;

    const xScale = d3.scaleBand()
        .domain(months)
        .range([0, width])
        .padding(0.05);

    const yScale = d3.scaleBand()
        .domain(years)
        .range([0, height])
        .padding(0.05);

    const allTemps = Array.from(processedData.values()).flatMap(monthData => Array.from(monthData.values()).map(d => d.max));
    const maxTemp = d3.max(allTemps);
    const minTemp = d3.min(allTemps);

    const colorScale = d3.scaleSequential()
        .interpolator(d3.interpolateYlOrRd)
        .domain([minTemp, maxTemp]);

    const tooltip = d3.select("body").append("div")
        .attr("class", "tooltip")
        .style("position", "absolute")
        .style("background-color", "lightgray")
        .style("padding", "10px")
        .style("border-radius", "5px")
        .style("display", "none")
        .style("pointer-events", "none")
        .style("color", "black");

    years.forEach(year => {
        months.forEach(month => {
            const tempStats = processedData.get(year)?.get(month) || { max: 0, mean: 0, median: 0, mode: 0 };
            svg.append("rect")
                .attr("x", xScale(month))
                .attr("y", yScale(year))
                .attr("width", xScale.bandwidth())
                .attr("height", yScale.bandwidth())
                .style("fill", colorScale(tempStats.max))
                .style("stroke", "white")
                .style("stroke-width", 0.5)
                .on("mouseover", function () {
                    d3.select(this).style("stroke", "black").style("stroke-width", 1.5);
                    tooltip
                        .style("display", "block")
                        .html(`
                            <strong>Year-Month:</strong> ${year} - ${month}<br>
                            <strong>Max Temp:</strong> ${tempStats.max.toFixed(2)}°C<br>
                            <strong>Mean Temp:</strong> ${tempStats.mean.toFixed(2)}°C<br>
                            <strong>Median Temp:</strong> ${tempStats.median.toFixed(2)}°C<br>
                            <strong>Mode Temp:</strong> ${tempStats.mode.toFixed(2)}°C
                        `);
                })
                .on("mousemove", function (event) {
                    tooltip
                        .style("top", (event.pageY - 10) + "px")
                        .style("left", (event.pageX + 10) + "px");
                })
                .on("mouseout", function () {
                    d3.select(this).style("stroke", "white").style("stroke-width", 0.5);
                    tooltip.style("display", "none");
                });
        });
    });

    svg.append("g")
        .attr("transform", `translate(0, ${height})`)
        .call(d3.axisBottom(xScale))
        .selectAll("text")
        .style("text-anchor", "middle")
        .style("font-size", "12px");

    svg.append("g")
        .call(d3.axisLeft(yScale))
        .selectAll("text")
        .style("font-size", "12px");

    const legendWidth = 200;
    const legendHeight = 10;
    const legend = svg.append("g")
        .attr("transform", `translate(${width - legendWidth - 20}, ${height + 30})`);

    const legendScale = d3.scaleLinear()
        .domain(colorScale.domain())
        .range([0, legendWidth]);

    const legendAxis = d3.axisBottom(legendScale)
        .ticks(5)
        .tickSize(-legendHeight);

    legend.append("defs")
        .append("linearGradient")
        .attr("id", "legend-gradient")
        .selectAll("stop")
        .data(colorScale.ticks(10).map((t, i, n) => ({
            offset: `${100 * i / n.length}%`,
            color: colorScale(t)
        })))
        .enter().append("stop")
        .attr("offset", d => d.offset)
        .attr("stop-color", d => d.color);

    legend.append("rect")
        .attr("width", legendWidth)
        .attr("height", legendHeight)
        .style("fill", "url(#legend-gradient)");

    legend.append("g")
        .attr("transform", `translate(0, ${legendHeight})`)
        .call(legendAxis)
        .select(".domain").remove();

    svg.append("text")
        .attr("x", width / 2)
        .attr("y", -10)
        .attr("text-anchor", "middle")
        .style("font-size", "16px")
        .style("font-weight", "bold")
        .text("Heatmap of Maximum Temperatures (°C)");
}

function downloadHeatmap() {
    const svgElement = document.querySelector('#heatmap svg');
    const serializer = new XMLSerializer();
    const svgString = serializer.serializeToString(svgElement);

    const canvas = document.createElement("canvas");
    const context = canvas.getContext("2d");

    const width = svgElement.getBoundingClientRect().width;
    const height = svgElement.getBoundingClientRect().height;
    canvas.width = width * 2; // Double the size for high-quality export
    canvas.height = height * 2; 
    context.scale(2, 2); // Scale context to make the image high-resolution

    const img = new Image();
    const svgBlob = new Blob([svgString], { type: "image/svg+xml;charset=utf-8" });
    const url = URL.createObjectURL(svgBlob);

    img.onload = function () {
        context.drawImage(img, 0, 0);
        URL.revokeObjectURL(url);

        const imgURI = canvas.toDataURL("image/png").replace("image/png", "image/octet-stream");

        const downloadLink = document.createElement("a");
        downloadLink.href = imgURI;
        downloadLink.download = "heatmap_chart.png";
        document.body.appendChild(downloadLink);
        downloadLink.click();
        document.body.removeChild(downloadLink);
    };

    img.src = url;
}

// Attach the function to the global window object
window.downloadHeatmap = downloadHeatmap;
