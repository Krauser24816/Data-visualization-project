// RadarChart.js

// Import the utility function
import { getTop5Substances } from './d3_utils.js';

// Function to create the radar chart
export function createRadarChart(emissionsData) {
    const width = 550,
          height = 550,
          margin = {top: 50, right: 120, bottom: 50, left: 50}; // Increased right margin for label spacing

    const adjustedWidth = width - margin.left - margin.right;
    const adjustedHeight = height - margin.top - margin.bottom;

    const svg = d3.select('#radarChart')
                  .append('svg')
                  .attr('width', width + margin.right) // Added extra width to account for the right margin
                  .attr('height', height)
                  .append('g')
                  .attr('transform', `translate(${margin.left + adjustedWidth / 2}, ${margin.top + adjustedHeight / 2})`);

    const levels = 8;
    const top5Substances = getTop5Substances(emissionsData);
    const radarRadius = Math.min(adjustedWidth / 2, adjustedHeight / 2) - 50;
    const angleSlice = Math.PI * 2 / top5Substances.length;
    const maxEmission = d3.max(top5Substances, d => d.total_emissions);
    const rScale = d3.scaleLinear().range([0, radarRadius]).domain([0, maxEmission]);

    for (let i = 0; i <= levels; i++) {
        const r = (i / levels) * radarRadius;
        svg.append('circle')
           .attr('cx', 0)
           .attr('cy', 0)
           .attr('r', r)
           .style('fill', 'none')
           .style('stroke', '#000')
           .style('stroke-width', 0.5);
    }

    function wrap(text, width) {
        text.each(function() {
            const textElement = d3.select(this);
            const words = textElement.text().split(/\s+/).reverse();
            let word, line = [], lineNumber = 0, lineHeight = 1.1;
            const y = textElement.attr('y');
            const x = textElement.attr('x');
            const dy = parseFloat(textElement.attr('dy') || 0);
            let tspan = textElement.text(null).append('tspan').attr('x', x).attr('y', y).attr('dy', dy + 'em');

            while (word = words.pop()) {
                line.push(word);
                tspan.text(line.join(' '));
                if (tspan.node().getComputedTextLength() > width) {
                    line.pop();
                    tspan.text(line.join(' '));
                    line = [word];
                    tspan = textElement.append('tspan').attr('x', x).attr('y', y).attr('dy', ++lineNumber * lineHeight + dy + 'em').text(word);
                }
            }
        });
    }

    top5Substances.forEach((d, i) => {
        const angle = angleSlice * i;
        const x = rScale(maxEmission) * Math.cos(angle - Math.PI / 2);
        const y = rScale(maxEmission) * Math.sin(angle - Math.PI / 2);

        svg.append('line')
           .attr('x1', 0)
           .attr('y1', 0)
           .attr('x2', x)
           .attr('y2', y)
           .style('stroke', 'black')
           .style('stroke-width', 1);

        const text = svg.append('text')
           .attr('x', x * 1.3)
           .attr('y', y * 1.3)
           .attr('dy', '0.35em')
           .style('text-anchor', x < 0 ? 'end' : 'start')
           .style('font-size', '12px')
           .style('fill', 'black')
           .text(`${d.substance_name}: ${d.total_emissions.toFixed(2)} kg`);

        wrap(text, 80);
    });

    const radarLine = d3.lineRadial()
                        .radius(d => rScale(d.total_emissions))
                        .angle((d, i) => i * angleSlice)
                        .curve(d3.curveLinearClosed);

    svg.append('path')
       .datum(top5Substances)
       .attr('d', radarLine)
       .style('fill', '#1f77b4')
       .style('fill-opacity', 0.5)
       .style('stroke', '#1f77b4')
       .style('stroke-width', 2);

    svg.selectAll('.radarCircle')
       .data(top5Substances)
       .enter()
       .append('circle')
       .attr('cx', d => rScale(d.total_emissions) * Math.cos(angleSlice * top5Substances.indexOf(d) - Math.PI / 2))
       .attr('cy', d => rScale(d.total_emissions) * Math.sin(angleSlice * top5Substances.indexOf(d) - Math.PI / 2))
       .attr('r', 5)
       .style('fill', '#1f77b4')
       .style('fill-opacity', 0.9);
    
}

function downloadRadarChart() {
    const svgElement = document.querySelector('#radarChart svg');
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
        downloadLink.download = "radar_chart.png";
        document.body.appendChild(downloadLink);
        downloadLink.click();
        document.body.removeChild(downloadLink);
    };

    img.src = url;
}

// Attach the function to the global window object
window.downloadRadarChart = downloadRadarChart;