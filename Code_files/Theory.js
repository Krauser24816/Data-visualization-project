// Theory.js

document.addEventListener("DOMContentLoaded", function () {
    // Introduction Text
    const introductionText = `
        Air quality and temperature fluctuations have become a growing global concern. This project explores their relationship by analyzing data from 2014 to 2024 in the Australian Capital Territory. The aim is to identify patterns that reveal how deteriorating air quality influences local climate trends, offering valuable insights to inform future environmental policies.
    `;

    // Motivation Text
    const motivationText = `
        The growing intensity of extreme weather events and rising pollution levels underscore the critical need to explore their interconnections. The Black Summer bushfires of 2019-2020 severely deteriorated air quality, underscoring the urgency of addressing these challenges. This study investigates how global warming and climate change are influencing temperature patterns in the Australian Capital Region. By highlighting key case studies, the research aims to offer valuable insights for policymakers and environmental agencies, guiding informed decisions on climate action and public health.
    `;

    // Research Questions Array
    const researchQuestions = [
        "Which substances have the most significant impact on specific air pollutants (CO, NO₂, O₃), and how do these impacts vary over time?",
        "What is the relationship between different pollutants and temperature variations, and which pollutants have the most significant impact on temperature changes?"
    ];

    // Insert Introduction with styling
    const introSection = document.getElementById("section2");
    introSection.innerHTML += `
        <p style="font-size: 1.1em; text-align: left; line-height: 1.6; margin: 20px 0; color: #333;">
            ${introductionText}
        </p>
    `;

    // Insert Motivation and Research Questions in Background Section
    const backgroundSection = document.getElementById("section3");
    backgroundSection.innerHTML += `
        <p style="font-size: 1.1em; text-align: left; line-height: 1.6; margin: 20px 0; color: #333;">
            ${motivationText}
        </p>
        <h3 style="font-size: 1.2em; font-weight: bold; margin-top: 20px; color: #2c3e50;">Research Questions</h3>
    `;

    // Populate Research Questions with numbered items (Q1, Q2)
    const questionsList = document.createElement("div");
    questionsList.style.marginTop = "10px";
    questionsList.style.color = "#333";
    questionsList.style.fontSize = "1em";

    researchQuestions.forEach((question, index) => {
        const questionItem = document.createElement("p");
        questionItem.textContent = `Q${index + 1}: ${question}`;
        questionItem.style.marginBottom = "10px";
        questionItem.style.textAlign = "left";
        questionsList.appendChild(questionItem);
    });

    backgroundSection.appendChild(questionsList);

    // Additional styling for sections
    introSection.style.padding = "20px";
    introSection.style.borderRadius = "8px";
    introSection.style.backgroundColor = "#f9f9f9";
    introSection.style.boxShadow = "0 4px 8px rgba(0, 0, 0, 0.1)";

    backgroundSection.style.padding = "20px";
    backgroundSection.style.borderRadius = "8px";
    backgroundSection.style.backgroundColor = "#f9f9f9";
    backgroundSection.style.boxShadow = "0 4px 8px rgba(0, 0, 0, 0.1)";
});


// Theory.js
document.addEventListener("DOMContentLoaded", function () {
    // Basics Section Content
    const basicsContent = [
        {
            term: "1. Carbon Monoxide (CO):",
            description: "CO is a colorless, odorless gas produced by the incomplete combustion of fossil fuels. High levels of CO can be toxic as it reduces the amount of oxygen that can be transported in the bloodstream to critical parts of the body."
        },
        {
            term: "2. Nitrogen Dioxide (NO₂):",
            description: "NO₂ is a reactive gas resulting from burning fuel in vehicles, power plants, and industrial facilities. It contributes to respiratory issues and plays a role in the formation of ground-level ozone and particulate matter."
        },
        {
            term: "3. Volatile Organic Compounds (V.O.C.):",
            description: "V.O.C.s are a group of organic chemicals that easily become vapors or gases. They are emitted from various products and processes, including vehicle emissions, industrial activities, and chemical products. V.O.C.s contribute to the formation of smog and pose health risks when inhaled over long periods."
        },
        {
            term: "4. Ozone (O₃):",
            description: "Ground-level ozone is a secondary pollutant formed when V.O.C.s and NO₂ react in sunlight. Unlike the protective ozone layer in the upper atmosphere, ground-level ozone is harmful to respiratory health and contributes to smog."
        },
        {
            term: "5. Particulate Matter (PM10):",
            description: "PM10 refers to airborne particles with diameters of 10 micrometers or less. These particles can penetrate the respiratory system and cause health issues, particularly for people with existing respiratory conditions."
        },
        {
            term: "6. Particulate Matter (PM2.5):",
            description: "PM2.5 includes particles that are 2.5 micrometers or smaller in diameter. Due to their small size, they can penetrate deeply into the lungs and even enter the bloodstream, causing cardiovascular and respiratory issues."
        },
        {
            term: "7. Relationship between Temperature and Air Quality:",
            description: "Temperature affects air quality by influencing the rate of chemical reactions that produce pollutants like ozone. High temperatures can increase the levels of ground-level ozone and particulate matter. Conversely, air pollution can impact local temperatures. For instance, particles in the air can affect sunlight absorption and lead to localized warming or cooling effects."
        },
        {
            term: "8. Air Quality Index (AQI):",
            description: "The AQI is a standardized index used to communicate how polluted the air currently is or how polluted it is forecasted to become. The AQI scale ranges from 0 to 500, with higher values indicating more significant health risks. It is based on the levels of key pollutants including CO, NO₂, O₃, PM10, and PM2.5. The AQI provides guidelines to the public on when air quality is likely to be safe or hazardous. For example, values between 0 and 50 are considered good, while values above 300 indicate hazardous conditions that pose serious health risks to the entire population."
        }
    ];

    // Populate Basics section
    const basicsSection = document.getElementById("section4");
    basicsContent.forEach(item => {
        const termElement = document.createElement("h4");
        termElement.textContent = item.term;
        termElement.style.color = "#2c3e50";
        termElement.style.marginBottom = "5px";
        
        const descriptionElement = document.createElement("p");
        descriptionElement.textContent = item.description;
        descriptionElement.style.marginLeft = "20px";
        descriptionElement.style.lineHeight = "1.5";
        descriptionElement.style.color = "#333";
        
        basicsSection.appendChild(termElement);
        basicsSection.appendChild(descriptionElement);
    });

    // Additional styling for Basics section
    basicsSection.style.padding = "20px";
    basicsSection.style.borderRadius = "8px";
    basicsSection.style.backgroundColor = "#f9f9f9";
    basicsSection.style.boxShadow = "0 4px 8px rgba(0, 0, 0, 0.1)";
});




const radartheoryContent = `
  <h3>Explanation of the Radar Chart</h3>
  <p>This radar chart represents the top five substances by total emissions, highlighting key pollutants in the air. 
     Each axis reflects the quantity (in kg) of a specific substance, allowing for easy comparison between them. 
     The chart helps in identifying which pollutants contribute the most to air quality issues, aiding in the analysis 
     of their impact on temperature variations.</p>
  <p>By visualizing these pollutants on a common scale, we can observe how the emissions of each substance vary in magnitude. 
     This insight is crucial for understanding the predominant pollutants in the region and their possible effects on both 
     environmental health and public policy. This data can inform targeted actions to mitigate the most impactful emissions.</p>
  <h4>Key Observations:</h4>
  <ul>
    <li><strong>Oxides of Nitrogen:</strong> Highest contributor, with a significant impact on air quality.</li>
    <li><strong>Carbon Monoxide:</strong> High levels indicate combustion-related sources.</li>
    <li><strong>PM10:</strong> Large particulates, affecting visibility and respiratory health.</li>
    <li><strong>VOCs:</strong> Contributes to ground-level ozone formation.</li>
    <li><strong>PM2.5:</strong> Small particulates, posing deeper respiratory risks.</li>
  </ul>
`;

document.getElementById("radarChart_theory").innerHTML = radartheoryContent;

// Theory text for bar chart
const BartheoryContent = `
 <h3>Explanation of the Bar Chart</h3>
 <p>This bar chart represents the total emissions of various pollutants in the air, allowing for a comparison of the
    amount emitted for each substance. Substances are ordered in descending order of total emissions, highlighting
    the most prevalent pollutants in the dataset.</p>
 <p>The log scale used in the x-axis helps to accommodate the wide range of emission values, making both smaller and
    larger values visible on the same chart. This is crucial for understanding the relative impact of each substance
    on air quality.</p>
 <h4>Key Observations:</h4>
 <ul>
   <li><strong>Highest Contributors:</strong> Oxides of Nitrogen and Carbon Monoxide are the largest contributors, indicating their significant presence in the air.</li>
   <li><strong>Particulate Matter:</strong> Both PM10 and PM2.5 appear prominently, showcasing the presence of airborne particles of varying sizes.</li>
   <li><strong>Volatile Organic Compounds:</strong> These compounds, including formaldehyde, impact both air quality and human health.</li>
 </ul>
`;

// Insert theory content into the HTML
document.getElementById("barChart_theory").innerHTML = BartheoryContent;



const stackedAreaTheoryContent = `
    <h3>Explanation of the Stacked Area Graph</h3>
    <p>The stacked area graph visually represents the cumulative emissions of top pollutants over time. By stacking each substance layer on top of the previous one, this chart highlights both individual contributions and the overall trend in emissions. The x-axis represents the years, while the y-axis shows the total quantity of emissions.</p>
    <p>This type of chart is particularly effective for understanding how different substances have contributed to pollution over time, as well as tracking changes in emissions for each substance. For instance, certain pollutants may see a decline due to regulatory policies, while others might increase due to industrial activities. Observing such trends can guide environmental policy and regulation efforts, helping prioritize which pollutants need stricter control.</p>
    <p>By using a color-blind safe color palette, this visualization ensures inclusivity, making the data accessible to a wide audience.</p>
`;

// Insert the theory content into the HTML
document.getElementById("stackedAreaTheory").innerHTML = stackedAreaTheoryContent;


const stackedAreaTheory2 = `
  <h3>Explanation of the Stacked Area Graph of Pollutants</h3>
  <p>The stacked area graph showcases cumulative trends of pollutant levels over time. This graph is invaluable in assessing how the presence of key pollutants has fluctuated yearly, identifying increases, declines, and constant levels, influenced by environmental or regulatory factors.</p>
  <p>Different colors represent specific pollutants, making it clear which substances contribute most or least to total pollution at any given time. Such visualizations can assist in prioritizing environmental policies to target high-impact pollutants effectively.</p>
`;

document.getElementById("stackedAreaTheory2").innerHTML = stackedAreaTheory2;
const circularPackingIntroContent = `
  <h3>Introduction to Circular Packing</h3>
  <p>
    The circular packing visualization illustrates the relationships and hierarchical composition of various pollutants
    that impact air quality. Each pollutant is represented as a "node" within the diagram, with its relative size and position
    indicating its importance or prevalence at different stages of emissions and air quality analysis.
  </p>
`;
document.getElementById("circularPackingIntro").innerHTML = circularPackingIntroContent;

const circularPackingTheoryContent = `
  <h3>Detailed Explanation of Circular Packing</h3>
  <ul>
    <li>
      <strong>Pollutants during Emissions:</strong> Pollutants such as <em>NO₂</em> (Nitrogen Dioxide), <em>CO</em> (Carbon Monoxide),
      and <em>VOC</em> (Volatile Organic Compounds) are prominent during the initial emission phase. These substances are typically released directly from
      sources like vehicles, industrial facilities, and chemical processes. For example, the combustion of fossil fuels in
      car engines emits a high level of CO and NO₂ directly into the atmosphere.
    </li>
    <li>
      <strong>Transformation in the Air:</strong> Once released, these pollutants often undergo chemical transformations due
      to reactions with sunlight and other chemicals present in the atmosphere. For instance, VOCs can react with NO₂ in
      the presence of sunlight, producing secondary pollutants like ozone (O₃). This process is a significant factor in
      the formation of smog, particularly in urban areas.
    </li>
    <li>
      <strong>Particles Dominating Air Quality Measures:</strong> In air quality analysis, particulate matter such as
      <em>PM₂.₅</em> (particles smaller than 2.5 micrometers) and <em>PM₁₀</em> (particles smaller than 10 micrometers) are
      often the dominant pollutants. These particles can originate from chemical transformations involving NO₂, VOCs, and
      other pollutants. Due to their small size, PM₂.₅ and PM₁₀ particles are particularly harmful as they can penetrate
      deep into the lungs and even enter the bloodstream, posing health risks.
    </li>
    <li>
      <strong>Example:</strong> In a city with heavy traffic, the concentration of CO and NO₂ is high during rush hours. However, by the
      time air quality is measured later in the day, some of these pollutants have transformed into particulate matter
      (PM₂.₅ and PM₁₀), which becomes the primary concern for health monitoring. This shift highlights the importance of
      understanding pollutant transformation in assessing air quality.
    </li>
  </ul>
  <p>
    The circular packing model effectively demonstrates the multi-stage lifecycle of pollutants, from emission to transformation.
    By visualizing this complex interaction, it provides insights into which pollutants are most prevalent during emissions
    versus those that pose a long-term threat to air quality. Such insights are crucial for developing targeted strategies to
    mitigate air pollution at its source and manage its impact on health and the environment.
  </p>
`;
document.getElementById("circularPackingTheory").innerHTML = circularPackingTheoryContent;


document.addEventListener("DOMContentLoaded", function () {
    // Explanation for the Heatmap
    const heatmapExplanationContent = `
        <h3>Explanation of the Heatmap</h3>
        <p>This heatmap visualizes the maximum temperatures recorded over different months and years. 
        The color gradient represents temperature levels, with warmer colors indicating higher temperatures.</p>
        <p>Hovering over each tile reveals the maximum temperature along with statistical measures like 
        mean, median, and mode for that month. These statistics provide deeper insights:</p>
        <ul>
            <li><strong>Mean:</strong> The average temperature, helping to understand general trends over time.</li>
            <li><strong>Median:</strong> The middle temperature value, which represents typical conditions without being affected by extreme highs or lows.</li>
            <li><strong>Mode:</strong> The most frequently recorded temperature, showing common temperature conditions.</li>
        </ul>
    `;

    // Insert the explanation content into the heatmap explanation div
    const heatmapExplanationDiv = document.getElementById("heatmapExplanation");
    heatmapExplanationDiv.innerHTML = heatmapExplanationContent;
});

document.addEventListener("DOMContentLoaded", function () {
    const lineGraphsExplanationContent = `
        <h3>Explanation of Line Graphs</h3>
        <p>These line graphs illustrate the trend of various air pollutants from 2014 to 2024. By examining
        individual pollutant levels over the months within each year, we can identify seasonal variations and
        assess how pollutant levels have changed over the years.</p>
        <p>The pollutants displayed include:</p>
        <ul>
            <li><strong>CO (Carbon Monoxide):</strong> Primarily emitted from vehicle exhaust, it can indicate traffic levels and fuel combustion efficiency.</li>
            <li><strong>O₃ (Ozone):</strong> Formed by the reaction of sunlight with pollutants like VOCs and NO₂, ozone levels fluctuate with sunlight intensity.</li>
            <li><strong>PM10 (Particulate Matter ≤10μm):</strong> Particles like dust, pollen, and mold that can affect respiratory health.</li>
            <li><strong>NO₂ (Nitrogen Dioxide):</strong> A marker of combustion processes, mainly from vehicles and industrial emissions.</li>
            <li><strong>PM2.5 (Particulate Matter ≤2.5μm):</strong> Smaller particles that penetrate deep into the lungs, affecting cardiovascular and respiratory health.</li>
        </ul>
    `;

    const lineGraphsExplanationDiv = document.createElement("div");
    lineGraphsExplanationDiv.id = "lineGraphsExplanation";
    lineGraphsExplanationDiv.innerHTML = lineGraphsExplanationContent;

    document.querySelector("#section14").appendChild(lineGraphsExplanationDiv);
});

document.addEventListener("DOMContentLoaded", function () {
    // Explanation for the Prediction Graph
    const predictionGraphExplanationContent = `
        <h3>Explanation of Prediction Graph</h3>
        <p>This prediction graph visualizes projected Air Quality and Temperature values for the next five years. 
        Using a polynomial regression model, historical pollutant data has been analyzed to predict future values 
        based on observed temperature trends. This model provides an estimate of how each pollutant's level might 
        change, helping in understanding potential future air quality patterns.</p>
        <p>The model uses the following indicators:</p>
        <ul>
            <li><strong>Air Quality:</strong> Derived from data collected over the years, indicating levels of pollutants such as CO, O3, PM10, NO2, and PM2.5.</li>
            <li><strong>Temperature:</strong> Used as a key variable in regression to understand the seasonal and annual variations of pollutant levels.</li>
        </ul>
        <p>Hovering over each point shows the temperature and air quality level for that year, giving a detailed perspective of each pollutant’s projected trend.</p>
    `;

    // Insert the explanation content below the prediction graph section
    const predictionGraphExplanationDiv = document.createElement("div");
    predictionGraphExplanationDiv.id = "predictionGraphExplanation";
    predictionGraphExplanationDiv.innerHTML = predictionGraphExplanationContent;

    document.querySelector("#section16").appendChild(predictionGraphExplanationDiv);
});

document.addEventListener("DOMContentLoaded", function () {
    // Conclusion content
    const conclusionContent = `
        <h3>Key Observations on Emissions and Air Quality</h3>
        <ul>
            <li>
                <strong>Emissions Impact Over Time:</strong> While emissions do not directly impact air quality immediately,
                they gradually contribute to <strong>long-term changes</strong> in air quality through chemical reactions and environmental processes.
                These processes transform pollutants, increasing their harmful effects on air quality over time.
            </li>
            <li>
                <strong>Temperature and Air Quality Interaction:</strong> Air quality itself does not have an immediate effect on temperature.
                However, as pollutants undergo multiple <strong>chemical reactions</strong> in the atmosphere, they contribute to a rise in temperature.
                These reactions release energy and interact with other atmospheric components, indirectly leading to warming effects.
            </li>
            <li>
                <strong>Temperature's Role in Worsening Air Quality:</strong> A rise in temperature can exacerbate poor air quality.
                Warmer temperatures accelerate chemical reactions in the air, creating more reactive compounds and increasing concentrations of
                <strong>ozone and particulate matter</strong>. This cycle can lead to further heating, as pollutants like ozone contribute to trapping heat.
            </li>
        </ul>

        <h3>Mitigation Measures</h3>
        <ul>
            <li>
                <strong>Reducing Harmful Emissions:</strong> The primary way to prevent the negative impacts of emissions on air quality and temperature is by
                <strong>cutting off harmful emissions</strong>. This involves reducing pollutants released by industrial, transportation, and other sectors.
            </li>
            <li>
                <strong>Enforcing Strict Emission Regulations:</strong> Effective control requires implementing and enforcing <strong>strict regulations on emissions</strong>.
                Such regulations can limit the volume of harmful pollutants entering the atmosphere, helping to reduce the frequency and intensity of chemical reactions
                that degrade air quality and contribute to rising temperatures.
            </li>
        </ul>
    `;

    // Insert conclusion content into the section
    document.getElementById("conclusionContent").innerHTML = conclusionContent;
});


document.addEventListener("DOMContentLoaded", function () {
    // Data Credits content
    const dataCreditsContent = `
        <p>
            A special thanks to the <strong>Australian Government</strong> for providing high-quality, openly accessible data that enables comprehensive environmental analysis.
            The datasets used in this project are invaluable for understanding the impact of emissions, air quality, and temperature changes over time.
        </p>
        <p>Data Sources:</p>
        <ul>
            <li>
                <a href="https://data.gov.au/dataset/ds-dga-043f58e0-a188-4458-b61c-04e5b540aea4/distribution/dist-dga-9ec26edf-ea5b-4869-8c2c-38b41fb3a51d/details?q=" target="_blank">
                    Emissions Data
                </a> - Provided by the Australian Government, offering insights into the types and quantities of pollutants emitted across regions.
            </li>
            <li>
                <a href="https://www.data.act.gov.au/Environment/Air-Quality-Monitoring-Data/94a5-zqnn/about_data" target="_blank">
                    Air Quality Data
                </a> - Collected by the ACT Government, this dataset tracks various air quality metrics critical to environmental and health analyses.
            </li>
            <li>
                <a href="https://reg.bom.gov.au/climate/data/" target="_blank">
                    Temperature Data
                </a> - Provided by the Bureau of Meteorology, this dataset offers comprehensive climate information for Australia.
            </li>
            <li>
                <a href="https://www.abs.gov.au/statistics/standards/australian-statistical-geography-standard-asgs-edition-3/jul2021-jun2026/access-and-downloads/digital-boundary-files" target="_blank">
                    Shape Files for the Australian Capital Region
                </a> - The Australian Bureau of Statistics provides this dataset for accurate geographical mapping and boundary analysis.
            </li>
        </ul>
    `;

    // Insert the data credits content into the section
    document.getElementById("dataCreditsContent").innerHTML = dataCreditsContent;
});
