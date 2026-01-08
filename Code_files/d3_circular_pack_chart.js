// File: d3_circular_pack_chart.js

export function createCircularPacking() {
    // Hierarchical data structure
    const data = {
        name: "Pollutants",
        children: [
            {
                name: "PM10_AQI",
                children: [
                    { name: "CO", value: 1 },
                    { name: "NO2", value: 1 },
                    { name: "VOC", value: 1 },
                    { name: "Other Particles", value: 1 }
                ]
            },
            {
                name: "PM2.5_AQI",
                children: [
                    { name: "CO", value: 1 },
                    { name: "NO2", value: 1 },
                    { name: "Other Particles", value: 1 }
                ]
            },
            {
                name: "CQ_AQI",
                children: [
                    { name: "CO", value: 1 }
                ]
            },
            {
                name: "NO2_AQI",
                children: [
                    { name: "NO2", value: 1 }
                ]
            },
            {
                name: "O3_AQI",
                children: [
                    { name: "VOC", value: 1 }
                ]
            }
        ]
    };

    // Expanded SVG container dimensions
    const container = document.getElementById("circularPacking");
    const width = container.clientWidth;
    const height = container.clientHeight;

    // Remove any existing SVG to avoid multiple appends on reload
    d3.select("#circularPacking").selectAll("*").remove();

    const svg = d3.select("#circularPacking")
        .append("svg")
        .attr("width", width)
        .attr("height", height)
        .attr("viewBox", `0 0 ${width} ${height}`)
        .style("display", "block")
        .style("margin", "0 auto");

    // Define hierarchy and pack layout
    const root = d3.hierarchy(data)
        .sum(d => d.value)
        .sort((a, b) => b.value - a.value);

    const pack = d3.pack()
        .size([width, height])
        .padding(10); // Increased padding for better readability

    pack(root);

    const color = d3.scaleOrdinal(d3.schemeCategory10);

    const node = svg.selectAll("g")
        .data(root.descendants())
        .enter().append("g")
        .attr("transform", d => `translate(${d.x}, ${d.y})`);

    node.append("circle")
        .attr("r", d => d.r)
        .attr("fill", d => (d.depth === 0 ? "#ffffff" : color(d.depth)))
        .attr("stroke", "#aaa")
        .attr("stroke-width", 1)
        .style("opacity", 0.9);

    // Add labels with annotations for parent nodes
    node.filter(d => d.depth === 1).each(function(d) {
        const angle = d.x > width / 2 ? 0 : Math.PI; // Calculate angle for arrow direction based on x position
        const offsetX = d.r * Math.cos(angle); // Calculate boundary point x
        const offsetY = d.r * Math.sin(angle); // Calculate boundary point y

        // Add label with an arrow for each parent node, starting from the boundary
        svg.append("text")
            .attr("x", d.x + (d.x > width / 2 ? offsetX + 50 : offsetX - 50)) // Adjust based on boundary
            .attr("y", d.y)
            .attr("text-anchor", d.x > width / 2 ? "start" : "end")
            .attr("dy", "0.35em")
            .style("font-size", "12px")
            .style("font-weight", "bold")
            .text(d.data.name);

        svg.append("line")
            .attr("x1", d.x + offsetX) // Start from the boundary point
            .attr("y1", d.y + offsetY)
            .attr("x2", d.x + (d.x > width / 2 ? offsetX + 40 : offsetX - 40))
            .attr("y2", d.y)
            .attr("stroke", "#333")
            .attr("stroke-width", 1)
            .attr("marker-end", "url(#arrowhead)");
    });

    // Add labels for child nodes inside their circles
    node.filter(d => d.depth === 2).append("text")
        .attr("text-anchor", "middle")
        .attr("dy", "0.3em")
        .style("font-size", d => d.data.name === "Other Particles" ? "14px" : `${Math.min(2 * d.r / d.data.name.length, 10)}px`) // Increased font for "Other Particles"
        .style("fill", "#333")
        .text(d => d.data.name);

    // Add arrowhead marker for the annotations
    svg.append("defs").append("marker")
        .attr("id", "arrowhead")
        .attr("viewBox", "0 -5 10 10")
        .attr("refX", 5)
        .attr("refY", 0)
        .attr("markerWidth", 6)
        .attr("markerHeight", 6)
        .attr("orient", "auto")
        .append("path")
        .attr("d", "M0,-5L10,0L0,5")
        .attr("fill", "#333");

    // Legend for the visualization with improved layout
    const legendBox = svg.append("g")
        .attr("class", "legend-box")
        .attr("transform", `translate(${width - 150}, 20)`); // Adjust to the right side with more space

    // Define legend box background with adjusted width and height
    legendBox.append("rect")
        .attr("width", 140) // Increased width for better spacing
        .attr("height", 50) // Adjusted height to fit both items comfortably
        .attr("fill", "#f9f9f9")
        .attr("stroke", "#333")
        .attr("stroke-width", 1)
        .attr("rx", 8)
        .attr("ry", 8);

    // Define the legend items and colors
    const legendData = [
        { label: "Air Quality (Parent)", color: color(1) },
        { label: "Particles (Child)", color: color(2) }
    ];

    // Add individual legend items, positioned vertically within the legend box
    const legendItems = legendBox.selectAll(".legend-item")
        .data(legendData)
        .enter().append("g")
        .attr("class", "legend-item")
        .attr("transform", (d, i) => `translate(10, ${i * 20 + 10})`); // Position items with padding inside the box

    // Append color rectangles to legend items
    legendItems.append("rect")
        .attr("width", 15)
        .attr("height", 15)
        .attr("fill", d => d.color)
        .attr("stroke", "#333");

    // Append text labels to legend items
    legendItems.append("text")
        .attr("x", 25) // Space between color box and text
        .attr("y", 12) // Vertical centering with the color box
        .text(d => d.label)
        .style("font-size", "12px")
        .attr("alignment-baseline", "middle");
}

function downloadCircularPacking() {
    const svgElement = document.querySelector('#circularPacking svg');
    const serializer = new XMLSerializer();
    const svgString = serializer.serializeToString(svgElement);

    const canvas = document.createElement("canvas");
    const context = canvas.getContext("2d");

    const width = svgElement.getBoundingClientRect().width;
    const height = svgElement.getBoundingClientRect().height;
    canvas.width = width * 2; // Double the width for high-quality export
    canvas.height = height * 2; 
    context.scale(2, 2); // Scale context to achieve higher resolution

    const img = new Image();
    const svgBlob = new Blob([svgString], { type: "image/svg+xml;charset=utf-8" });
    const url = URL.createObjectURL(svgBlob);

    img.onload = function () {
        context.drawImage(img, 0, 0);
        URL.revokeObjectURL(url);

        const imgURI = canvas.toDataURL("image/png").replace("image/png", "image/octet-stream");

        const downloadLink = document.createElement("a");
        downloadLink.href = imgURI;
        downloadLink.download = "circular_packing_chart.png";
        document.body.appendChild(downloadLink);
        downloadLink.click();
        document.body.removeChild(downloadLink);
    };

    img.src = url;
}

// Attach the function to the global window object
window.downloadCircularPacking = downloadCircularPacking;
