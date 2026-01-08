

// Function to create the bar chart with interactive hover info
export function createBarChart(emissionsData) {
   // Step 1: Summarize the emissions data and calculate mean, median, and mode
   const totalEmissions = d3.rollup(emissionsData, 
       v => d3.sum(v, d => +d.air_total_emission_kg), 
       d => d.substance_name);
   const emissionsArray = Array.from(totalEmissions, ([substance_name, total_emissions]) => ({
       substance_name,
       total_emissions,
       values: emissionsData.filter(d => d.substance_name === substance_name).map(d => +d.air_total_emission_kg)
   }));
   emissionsArray.sort((a, b) => b.total_emissions - a.total_emissions);

   // Function to calculate mean, median, and mode
   function calculateStatistics(values) {
       const mean = d3.mean(values).toFixed(2);
       const median = d3.median(values).toFixed(2);
       const mode = d3.mode(values) || "N/A";
       return { mean, median, mode };
   }

   // Set up dimensions and margins
   const margin = { top: 30, right: 30, bottom: 30, left: 250 };
   const width = 500 - margin.left - margin.right;
   const barHeight = 12;
   const height = emissionsArray.length * (barHeight + 10) + margin.top + margin.bottom;

   // Create the SVG container
   const svg = d3.select("#barChart")
                 .append("svg")
                 .attr("width", width + margin.left + margin.right)
                 .attr("height", height)
                 .append("g")
                 .attr("transform", `translate(${margin.left},${margin.top})`);

   // X-axis scale (for emissions)
   const x = d3.scaleLog().domain([1, d3.max(emissionsArray, d => d.total_emissions)]).range([0, width]);

   // Y-axis scale (for substance names)
   const y = d3.scaleBand()
               .range([0, height - margin.top - margin.bottom])
               .domain(emissionsArray.map(d => d.substance_name))
               .padding(0.2);

   // Add the x-axis to the chart
   svg.append("g")
      .attr("transform", `translate(0, 0)`)
      .call(d3.axisTop(x).ticks(5, ".2s"))
      .style("font-size", "12px");

   // Add the y-axis to the chart
   svg.append("g")
      .call(d3.axisLeft(y))
      .style("font-size", "12px");


   // Define a tooltip element if it hasn't been created already
   const hoverInfo = d3.select("body").append("div")
   .attr("class", "tooltip")
   .style("position", "absolute")
   .style("background-color", "lightgray")
   .style("color", "black")
   .style("padding", "5px")
   .style("border-radius", "5px")
   .style("display", "none")
   .style("pointer-events", "none");

   // Create the bars with hover functionality
   svg.selectAll(".bar")
   .data(emissionsArray)
   .enter()
   .append("rect")
   .attr("class", "bar")
   .attr("x", 0)
   .attr("y", d => y(d.substance_name))
   .attr("width", d => x(d.total_emissions))
   .attr("height", y.bandwidth())
   .attr("fill", "#69b3a2")
   .on("mouseover", function(event, d) {
      d3.select(this).attr("fill", "#ff7f0e");

      const { mean, median, mode } = calculateStatistics(d.values);

      // Get the bar's coordinates
      const barX = this.getBoundingClientRect().x;
      const barY = this.getBoundingClientRect().y;

      // Show tooltip with additional info and bar coordinates
      hoverInfo.style("display", "block")
               .html(`
               <strong>${d.substance_name}</strong><br/>
               Mean: ${mean}<br/>
               Median: ${median}<br/>
               Mode: ${mode}
               `);
   })
   .on("mousemove", function(event) {
      // Calculate offsets between mouse and bar position
      const offsetX = 15; // Offset from the mouse to avoid overlap
      const offsetY = -25; // Offset above the bar

      // Position tooltip near the bar and slightly offset from the mouse
      hoverInfo.style("left", `${event.pageX + offsetX}px`)
               .style("top", `${event.pageY + offsetY}px`);
   })
   .on("mouseout", function() {
      d3.select(this).attr("fill", "#69b3a2");
      hoverInfo.style("display", "none");
   });
      // Add text labels for emissions values
      svg.selectAll(".label")
         .data(emissionsArray)
         .enter()
         .append("text")
         .attr("class", "label")
         .attr("x", d => Math.max(x(d.total_emissions) + 3, 1)) // Adjusted to avoid overlap
         .attr("y", d => y(d.substance_name) + y.bandwidth() / 2 + 4)
         .text(d => d.total_emissions.toFixed(2))
         .style("font-size", "10px")
         .style("fill", "#000");
   }
// Function to download the bar chart as a high-quality PNG image
function downloadBarChart() {
   const svgElement = document.querySelector('#barChart svg');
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
       downloadLink.download = "bar_chart.png";
       document.body.appendChild(downloadLink);
       downloadLink.click();
       document.body.removeChild(downloadLink);
   };

   img.src = url;
}

// Attach the function to the global window object
window.downloadBarChart = downloadBarChart;