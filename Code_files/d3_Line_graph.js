export function createLineGraphs(coData, o3Data, pm10Data, no2Data, pm25Data) {
    const width = document.getElementById("lineGraphs").clientWidth;
    const height = 400;
    const margin = { top: 60, right: 100, bottom: 50, left: 50 };

    d3.select("#lineGraphs").selectAll("*").remove();

    const mainContainer = d3.select("#lineGraphs")
        .append("div")
        .style("display", "flex")
        .style("flex-direction", "column")
        .style("align-items", "center");

    // Adjusted Slider labels with reduced width for tighter spacing
    const sliderLabelContainer = mainContainer.append("div")
        .style("width", "480px")  // Reduced width to bring labels closer
        .style("display", "flex")
        .style("justify-content", "space-between")
        .style("margin-bottom", "-8px");  // Fine-tune margin

    const years = d3.range(2014, 2025);
    sliderLabelContainer.selectAll("span")
        .data(years)
        .enter()
        .append("span")
        .style("font-size", "10px")
        .style("text-align", "center")
        .style("flex", "1")
        .text(d => d);

    // Slider container adjustments for improved alignment
    const sliderContainer = mainContainer.append("div")
        .attr("id", "yearSliderContainer")
        .style("display", "flex")
        .style("justify-content", "center")
        .style("align-items", "center")
        .style("width", "500px");  // Adjust width slightly for alignment

    sliderContainer.append("input")
        .attr("type", "range")
        .attr("id", "yearSlider")
        .attr("min", 2014)
        .attr("max", 2024)
        .attr("value", 2014)
        .style("width", "100%");

    sliderContainer.append("span")
        .attr("id", "selectedYear")
        .style("margin-left", "10px")
        .style("font-weight", "bold")
        .text("2014");

    const svg = mainContainer.append("svg")
        .attr("width", width)
        .attr("height", height)
        .append("g")
        .attr("transform", `translate(${margin.left}, ${margin.top})`);

    function drawLineGraph(year) {
        svg.selectAll("*").remove();

        const yearData = filterDataByYear(coData, o3Data, pm10Data, no2Data, pm25Data, year);

        const xScale = d3.scaleTime()
            .domain([new Date(year, 0, 1), new Date(year, 11, 31)])
            .range([0, width - margin.left - margin.right]);

        const yScale = d3.scaleLinear()
            .domain([0, d3.max(yearData, d => d.value)])
            .range([height - margin.top - margin.bottom, 0]);

        const line = d3.line()
            .x(d => xScale(new Date(d.date)))
            .y(d => yScale(d.value));

        const colorScale = d3.scaleOrdinal(d3.schemeCategory10)
            .domain(["CO", "O3", "PM10", "NO2", "PM2.5"]);

        ["CO", "O3", "PM10", "NO2", "PM2.5"].forEach((pollutant, i) => {
            svg.append("path")
                .datum(yearData.filter(d => d.pollutant === pollutant))
                .attr("fill", "none")
                .attr("stroke", colorScale(pollutant))
                .attr("stroke-width", 1.5)
                .attr("d", line)
                .attr("class", "line");
        });

        svg.append("g")
            .attr("transform", `translate(0, ${height - margin.top - margin.bottom})`)
            .call(d3.axisBottom(xScale).ticks(d3.timeMonth.every(1)).tickFormat(d3.timeFormat("%b")));

        svg.append("g")
            .call(d3.axisLeft(yScale).ticks(5));

        const legend = svg.append("g")
            .attr("transform", `translate(${width - margin.right - 10}, 0)`);

        ["CO", "O3", "PM10", "NO2", "PM2.5"].forEach((pollutant, i) => {
            const legendRow = legend.append("g")
                .attr("transform", `translate(0, ${i * 20})`);

            legendRow.append("rect")
                .attr("width", 10)
                .attr("height", 10)
                .attr("fill", colorScale(pollutant));

            legendRow.append("text")
                .attr("x", -10)
                .attr("y", 10)
                .attr("text-anchor", "end")
                .text(pollutant);
        });
    }

    drawLineGraph(2014);

    d3.select("#yearSlider").on("input", function() {
        const selectedYear = +this.value;
        d3.select("#selectedYear").text(selectedYear);
        drawLineGraph(selectedYear);
    });
}

function filterDataByYear(coData, o3Data, pm10Data, no2Data, pm25Data, year) {
    const combinedData = [];

    const formatData = (data, valueKey, pollutant) => {
        return data.filter(d => new Date(d.Date).getFullYear() === year)
            .map(d => ({ date: d.Date, value: +d[valueKey], pollutant }));
    };

    combinedData.push(...formatData(coData, "CO", "CO"));
    combinedData.push(...formatData(o3Data, "O3_main", "O3"));
    combinedData.push(...formatData(pm10Data, "main_pm10", "PM10"));
    combinedData.push(...formatData(no2Data, "NO2", "NO2"));
    combinedData.push(...formatData(pm25Data, "main_pm2.5", "PM2.5"));

    return combinedData;
}

function downloadLineChart() {
    const svgElement = document.querySelector('#lineGraphs svg');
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
        downloadLink.download = "line_chart.png";
        document.body.appendChild(downloadLink);
        downloadLink.click();
        document.body.removeChild(downloadLink);
    };

    img.src = url;
}

// Attach the function to the global window object
window.downloadLineChart = downloadLineChart;
