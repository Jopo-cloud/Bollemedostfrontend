
fetch("http://localhost:3000/bollebasen/bestBMO")
.then(response => {
    if (!response.ok){
        throw new Error("Kunne ikke hente information");
    }
    return response.json();
})
.then(statistics => {
    const bestBMOScore = [];
    const nameOfPlace = [];

    statistics.forEach(statistic => {
        bestBMOScore.push(statistic.bestBMOScore);
        nameOfPlace.push(statistic.nameOfPlace);
    });
    const bestBMOChart = document.getElementById("bestBMO");

    new Chart(bestBMOChart, {
        type: "bar",
        data: {
            labels: nameOfPlace,
            datasets: [{
                label: "BMO-score",
                data: bestBMOScore,
                backgroundColor: [
                    "blue",
                    "green",
                    "orange",
                    "red",
                    "yellow"]
            }]
        },

        options: {
            indexAxis: "y",
        }
    })
});