import { PolynomialRegression } from 'https://esm.sh/ml-regression-polynomial';

export function doPrediction(coData, O3Data, pm10Data, no2Data, pm25Data, temperatureData) {
    console.log("Initializing doPrediction function");

    // Event listeners for radio buttons and dropdown
    document.querySelectorAll("input[name='pollutant']").forEach((radio) => {
        radio.addEventListener("change", () => {
            console.log("Pollutant selection changed:", radio.value);
            updatePlot();
        });
    });

    document.getElementById("yearSelect").addEventListener("change", function() {
        const selectedYear = this.value;
        console.log("Year selected from dropdown:", selectedYear);
        updatePlot();
    });

    function processPollutantData(data, valueKey, dateKey) {
        return data.map(d => ({
            year: new Date(d[dateKey]).getFullYear(),
            value: +d[valueKey]
        })).filter(d => !isNaN(d.value));
    }

    const processedData = {
        CO: processPollutantData(coData, "CO", "Date"),
        O3: processPollutantData(O3Data, "O3_main", "Date"),
        PM10: processPollutantData(pm10Data, "main_pm10", "Date"),
        NO2: processPollutantData(no2Data, "NO2", "Date"),
        PM25: processPollutantData(pm25Data, "main_pm2.5", "Date"),
    };

    console.log("Processed pollutant data:", processedData);

    // Aggregate temperature data by year
    const temperatureByYear = {};
    temperatureData.forEach(d => {
        const year = d.Year;
        const temp = +d["Maximum temperature (Degree C)"];
        if (!temperatureByYear[year]) temperatureByYear[year] = [];
        temperatureByYear[year].push(temp);
    });

    for (const year in temperatureByYear) {
        temperatureByYear[year] = d3.mean(temperatureByYear[year]);
    }

    console.log("Average temperature by year:", temperatureByYear);

    // Combine data by year
    const combinedData = [];
    for (let year = 2014; year <= 2024; year++) {
        combinedData.push({
            year,
            temperature: temperatureByYear[year] || 0,
            CO: d3.mean(processedData.CO.filter(d => d.year === year), d => d.value) || 0,
            O3: d3.mean(processedData.O3.filter(d => d.year === year), d => d.value) || 0,
            PM10: d3.mean(processedData.PM10.filter(d => d.year === year), d => d.value) || 0,
            NO2: d3.mean(processedData.NO2.filter(d => d.year === year), d => d.value) || 0,
            PM25: d3.mean(processedData.PM25.filter(d => d.year === year), d => d.value) || 0,
        });
    }

    console.log("Combined data:", combinedData);

    // Create Polynomial Model for each pollutant
    function createPolynomialModel(dataPoints) {
        console.log("Creating polynomial model for data points:", dataPoints);
        return new PolynomialRegression(
            dataPoints.map(d => d[0]), // X: temperature
            dataPoints.map(d => d[1]), // Y: pollutant values
            2 // degree
        );
    }

    const models = {};
    for (const pollutant of Object.keys(processedData)) {
        const dataPoints = combinedData.map(d => [d.temperature, d[pollutant]]);
        models[pollutant] = createPolynomialModel(dataPoints);
    }

    console.log("Generated polynomial models:", models);

    // Predict future values
    function predictFuture(year) {
        const tempEstimate = year - 2014 + 20;
        const predictions = {};
        for (const pollutant in models) {
            predictions[pollutant] = models[pollutant].predict(tempEstimate);
        }
        return { year, temperature: tempEstimate, ...predictions };
    }

    const futureData = [];
    for (let year = 2025; year <= 2030; year++) {
        futureData.push(predictFuture(year));
    }

    console.log("Future data predictions:", futureData);

    // Visualization setup for scatter plot with D3
    const svgWidth = 900;
    const svgHeight = 400; // Increased height for better spacing
    const margin = { top: 20, right: 30, bottom: 60, left: 60 }; // Increased bottom margin

    const svg = d3.select("#predictionGraph").append("svg")
        .attr("width", svgWidth)
        .attr("height", svgHeight)
        .append("g")
        .attr("transform", `translate(${margin.left},${margin.top})`);

    const xScale = d3.scaleLinear()
        .domain([0, 60])
        .range([0, svgWidth - margin.left - margin.right]);

    const yScale = d3.scaleLinear()
        .domain([0, d3.max(combinedData, d => Math.max(d.CO, d.O3, d.PM10, d.NO2, d.PM25)) * 1.2])
        .range([svgHeight - margin.top - margin.bottom, 0]);

    // Tooltip setup
    const tooltip = d3.select("body").append("div")
        .style("position", "absolute")
        .style("background-color", "#f9f9f9")
        .style("border", "1px solid #d3d3d3")
        .style("padding", "8px")
        .style("border-radius", "5px")
        .style("visibility", "hidden")
        .style("font-size", "12px");

    function updatePlot() {
        const selectedPollutant = document.querySelector("input[name='pollutant']:checked").value;
        const selectedYear = +document.getElementById("yearSelect").value;
        console.log("Updating plot for pollutant:", selectedPollutant, "and year:", selectedYear);

        svg.selectAll(".dot").remove();

        const pollutantData = combinedData.map(d => ({ x: d.temperature, y: d[selectedPollutant] }));
        console.log("Pollutant data for scatter plot:", pollutantData);

        const futureYearData = futureData.find(d => d.year === selectedYear);
        const futureDot = futureYearData
            ? [{ x: futureYearData.temperature, y: futureYearData[selectedPollutant] }]
            : [];

        // Plot historical data with tooltip
        svg.selectAll(`.${selectedPollutant}-dot`)
            .data(pollutantData)
            .enter().append("circle")
            .attr("class", `${selectedPollutant}-dot dot`)
            .attr("cx", d => xScale(d.x))
            .attr("cy", d => yScale(d.y))
            .attr("r", 5)
            .style("fill", "steelblue")
            .style("opacity", 0.8)
            .on("mouseover", (event, d) => {
                tooltip.style("visibility", "visible")
                    .html(`Temperature: ${d.x.toFixed(1)}°C<br>Air Quality: ${d.y.toFixed(2)}`);
            })
            .on("mousemove", (event) => {
                tooltip.style("top", (event.pageY - 10) + "px")
                    .style("left", (event.pageX + 10) + "px");
            })
            .on("mouseout", () => tooltip.style("visibility", "hidden"));

        // Plot future prediction data with tooltip
        svg.selectAll(`.${selectedPollutant}-future-dot`)
            .data(futureDot)
            .enter().append("circle")
            .attr("class", `${selectedPollutant}-future-dot dot`)
            .attr("cx", d => xScale(d.x))
            .attr("cy", d => yScale(d.y))
            .attr("r", 5)
            .style("fill", "darkorange")
            .style("opacity", 1)
            .on("mouseover", (event, d) => {
                tooltip.style("visibility", "visible")
                    .html(`Temperature: ${d.x.toFixed(1)}°C<br>Air Quality: ${d.y.toFixed(2)}`);
            })
            .on("mousemove", (event) => {
                tooltip.style("top", (event.pageY - 10) + "px")
                    .style("left", (event.pageX + 10) + "px");
            })
            .on("mouseout", () => tooltip.style("visibility", "hidden"));

        console.log("Future dot for prediction:", futureDot);
    }

    // Create Legend
    svg.append("circle").attr("cx", 20).attr("cy", -10).attr("r", 5).style("fill", "steelblue").style("opacity", 0.8);
    svg.append("text").attr("x", 30).attr("y", -5).text("Historical Data").style("font-size", "12px").attr("alignment-baseline", "middle");
    svg.append("circle").attr("cx", 150).attr("cy", -10).attr("r", 5).style("fill", "darkorange");
    svg.append("text").attr("x", 160).attr("y", -5).text("Predicted Data").style("font-size", "12px").attr("alignment-baseline", "middle");

    updatePlot();  // Initial call to display data

    svg.append("g")
        .attr("transform", `translate(0, ${svgHeight - margin.top - margin.bottom})`)
        .call(d3.axisBottom(xScale).ticks(10));

    svg.append("g")
        .call(d3.axisLeft(yScale).ticks(10));

    svg.append("text")
        .attr("x", (svgWidth - margin.left - margin.right) / 2)
        .attr("y", svgHeight - margin.bottom + 35) // Adjusted to be closer to the bottom
        .attr("text-anchor", "middle")
        .text("Temperature (°C)");

    svg.append("text")
        .attr("text-anchor", "middle")
        .attr("transform", `translate(-40, ${svgHeight / 2})rotate(-90)`)
        .text("Air Quality");

    updatePlot();
}

function downloadPredictionGraph() {
    const svgElement = document.querySelector('#predictionGraph svg');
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
        downloadLink.download = "prediction_graph.png";
        document.body.appendChild(downloadLink);
        downloadLink.click();
        document.body.removeChild(downloadLink);
    };

    img.src = url;
}

// Attach the function to the global window object
window.downloadPredictionGraph = downloadPredictionGraph;
