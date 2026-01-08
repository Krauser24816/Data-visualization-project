// File: d3_load_data.js

import { createRadarChart } from './d3_radar_chart.js';
import { createStackedAreaChart } from './d3_stackedArea_chart.js';
import { drawChoroplethMap } from './d3_choropleth_map.js';
import { createBarChart } from './d3_bar_chart.js';
import { drawStackedAreaChart2 } from './d3_stackedArea_chart2.js';
import { createCircularPacking } from './d3_circular_pack_chart.js';
import { createHeatMap } from './d3_Heatmap.js';
import { createLineGraphs } from './d3_Line_graph.js';
import { doPrediction } from './prediction_graph.js'

export let actGeoJSON;

function loadData() {
    return Promise.all([
        d3.csv('./Data_files/air_quality_cleaned.csv'),
        d3.csv('./Data_files/co_df_cleaned.csv'),
        d3.csv('./Data_files/emissions_act_cleaned.csv'),
        d3.csv('./Data_files/O3_cleaned.csv'),
        d3.csv('./Data_files/pm10_cleaned.csv'),
        d3.csv('./Data_files/no2_df_cleaned.csv'),
        d3.csv('./Data_files/pm25_cleaned.csv'),
        d3.csv('./Data_files/temperature_cleaned.csv'),
        d3.json('./Data_files/ACT.geojson')
    ]);
}

loadData().then(function([airQuality, coData, emissionsData, O3Data, pm10Data, no2Data, pm25Data, temperatureData, geoJSON]) {
    drawStackedAreaChart2(coData, O3Data, pm10Data, no2Data, pm25Data);
    createBarChart(emissionsData);
    createRadarChart(emissionsData);
    createStackedAreaChart(emissionsData);
    createCircularPacking();
    createHeatMap(temperatureData);
    createLineGraphs(coData, O3Data, pm10Data, no2Data, pm25Data)
    console.log("Error");
    doPrediction(coData, O3Data, pm10Data, no2Data, pm25Data, temperatureData);

    actGeoJSON = geoJSON;
    if (actGeoJSON && actGeoJSON.features) {
        drawChoroplethMap(coData, geoJSON);
    } else {
        console.error("GeoJSON data is missing or has no features.");
    }
}).catch(error => {
    console.error("Error loading data: ", error);
});
