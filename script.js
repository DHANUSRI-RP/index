document.getElementById('prediction-form').addEventListener('submit', function(event) {
    event.preventDefault();

    const soilQuality = document.getElementById('soil-quality').value;
    const weatherPatterns = document.getElementById('weather-patterns').value;
    const cropVariety = document.getElementById('crop-variety').value;

    const predictionData = {
        soil_quality: soilQuality,
        weather_patterns: weatherPatterns,
        crop_variety: cropVariety
    };

    fetch('http://your-backend-url/predict', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(predictionData)
    })
    .then(response => response.json())
    .then(data => {
        document.getElementById('prediction-result').innerText = `Predicted Crop Yield: ${data.yield}`;
    })
    .catch(error => {
        console.error('Error:', error);
        document.getElementById('prediction-result').innerText = 'An error occurred while predicting crop yield.';
    });
});
