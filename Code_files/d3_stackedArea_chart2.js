export function drawStackedAreaChart2(coData, o3Data, pm10Data, no2Data, pm25Data) {
    const width = document.getElementById("stackedArea2").clientWidth;
    const height = 400;
    const margin = { top: 20, right: 200, bottom: 50, left: 50 };

    const svg = d3.select("#stackedArea2")
        .append("svg")
        .attr("width", width)
        .attr("height", height)
        .append("g")
        .attr("transform", `translate(${margin.left}, ${margin.top})`);

    const parseDate = d3.timeParse("%Y-%m-%d");
    const parseYear = d3.timeFormat("%Y");

    function processPollutantData(data, valueKey, dateKey) {
        return data.map(d => {
            const date = parseDate(d[dateKey]);
            return {
                name: d.Name ? d.Name.toLowerCase().trim() : "Unknown",
                value: +d[valueKey],
                year: date ? parseYear(date) : null
            };
        }).filter(d => d.year && !isNaN(d.value));
    }

    const processedCOData = processPollutantData(coData, "CO", "Date");
    const processedO3Data = processPollutantData(o3Data, "O3_main", "Date");
    const processedPM10Data = processPollutantData(pm10Data, "main_pm10", "Date");
    const processedNO2Data = processPollutantData(no2Data, "NO2", "Date");
    const processedPM25Data = processPollutantData(pm25Data, "main_pm2.5", "Date");

    const dataByYear = {};
    [processedCOData, processedO3Data, processedPM10Data, processedNO2Data, processedPM25Data].forEach((dataset, i) => {
        dataset.forEach(d => {
            if (!dataByYear[d.year]) {
                dataByYear[d.year] = { year: d.year, CO: 0, O3: 0, PM10: 0, NO2: 0, PM25: 0 };
            }
            const keys = ["CO", "O3", "PM10", "NO2", "PM25"];
            dataByYear[d.year][keys[i]] += d.value;
        });
    });

    const stackedData = Object.values(dataByYear).sort((a, b) => a.year - b.year);

    const stack = d3.stack().keys(["CO", "O3", "PM10", "NO2", "PM25"]);
    const series = stack(stackedData);

    const xScale = d3.scaleTime()
        .domain(d3.extent(stackedData, d => new Date(d.year, 0, 1)))
        .range([0, width - margin.left - margin.right]);

    const yScale = d3.scaleLinear()
        .domain([0, d3.max(series[series.length - 1], d => d[1])])
        .range([height - margin.top - margin.bottom, 0]);

    const color = d3.scaleOrdinal()
        .domain(["CO", "O3", "PM10", "NO2", "PM25"])
        .range(["#377eb8", "#4daf4a", "#e41a1c", "#984ea3", "#ff7f00"]);

    const area = d3.area()
        .x(d => xScale(new Date(d.data.year, 0, 1)))
        .y0(d => yScale(d[0]))
        .y1(d => yScale(d[1]));

    // Tooltip for displaying pollutant name
    const hoverInfo = d3.select("body").append("div")
        .attr("class", "tooltip")
        .style("position", "absolute")
        .style("background-color", "lightgray")
        .style("padding", "5px")
        .style("border-radius", "5px")
        .style("display", "none")
        .style("pointer-events", "none")
        .style("color", "black");  // Ensure text is black

    // Draw Areas with hover effect
    svg.selectAll(".area")
        .data(series)
        .enter().append("path")
        .attr("class", "area")
        .attr("d", area)
        .style("fill", d => color(d.key))
        .style("opacity", 0.8)
        .on("mouseover", function(event, d) {
            d3.select(this).style("opacity", 1).style("stroke", "black").style("stroke-width", 1.5);
            hoverInfo.style("display", "block")
                     .html(`<strong>${d.key}</strong>`);
        })
        .on("mousemove", function(event) {
            hoverInfo.style("left", `${event.pageX + 10}px`).style("top", `${event.pageY - 20}px`);
        })
        .on("mouseout", function() {
            d3.select(this).style("opacity", 0.8).style("stroke", "none");
            hoverInfo.style("display", "none");
        });

    svg.append("g")
        .attr("transform", `translate(0, ${height - margin.top - margin.bottom})`)
        .call(d3.axisBottom(xScale).tickFormat(d3.timeFormat("%Y")));

    svg.append("g").call(d3.axisLeft(yScale));

    // Legend with background and positioning
    const legendBox = svg.append("g")
                         .attr("class", "legend-box")
                         .attr("transform", `translate(${width - margin.right + 10}, 20)`);

    legendBox.append("rect")
             .attr("width", 120)
             .attr("height", 110)
             .attr("x", -10)
             .attr("y", -10)
             .attr("fill", "#ffffff")
             .attr("stroke", "#333")
             .attr("rx", 8)
             .attr("ry", 8);

    ["CO", "O3", "PM10", "NO2", "PM25"].forEach((key, i) => {
        const legendRow = legendBox.append("g")
            .attr("transform", `translate(0, ${i * 20})`);

        legendRow.append("rect")
            .attr("width", 15)
            .attr("height", 15)
            .attr("fill", color(key));

        legendRow.append("text")
            .attr("x", 25)
            .attr("y", 12)
            .text(key)
            .style("font-size", "12px");
    });
}


function downloadStackedAreaChart2() {
    const svgElement = document.querySelector('#stackedArea2 svg');
    const serializer = new XMLSerializer();
    const svgString = serializer.serializeToString(svgElement);
    
    const canvas = document.createElement("canvas");
    const context = canvas.getContext("2d");

    const width = svgElement.getBoundingClientRect().width;
    const height = svgElement.getBoundingClientRect().height;
    canvas.width = width * 2; // Double the size for high quality
    canvas.height = height * 2;
    context.scale(2, 2); // Scale canvas for better resolution

    const img = new Image();
    const svgBlob = new Blob([svgString], { type: "image/svg+xml;charset=utf-8" });
    const url = URL.createObjectURL(svgBlob);

    img.onload = function () {
        context.drawImage(img, 0, 0);
        URL.revokeObjectURL(url);
        const imgURI = canvas.toDataURL("image/png").replace("image/png", "image/octet-stream");

        const downloadLink = document.createElement("a");
        downloadLink.href = imgURI;
        downloadLink.download = "stacked_area_chart_2.png";
        document.body.appendChild(downloadLink);
        downloadLink.click();
        document.body.removeChild(downloadLink);
    };

    img.src = url;
}

// Attach the function to the global window object
window.downloadStackedAreaChart2 = downloadStackedAreaChart2;
