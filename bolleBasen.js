function showTop3(category, area){
    fetch(`http://localhost:3000/bollebasen/top3?category=${category}&area=${area}`)
        .then(response => {
            if (!response.ok) {
        throw new Error("Kunne ikke hente informationen");
    }
    return response.json();
})
        .then(statistics => {
            const top3List = document.getElementById("top3List");
            top3List.className = "best3";
            top3List.innerHTML = "";

            statistics.forEach(statistic => {
                const top3Part = document.createElement("div");
                top3Part.classList.add("theBestPart");
                top3Part.textContent = statistic.name + " : " + statistic.score;

                top3List.appendChild(top3Part);

                console.log(statistic.name);
                console.log(statistic.score);
            })
        })
}

const areaDropDown = document.getElementById("chooseArea");
const categoryDropDown = document.getElementById("category");


areaDropDown.addEventListener("change", () => {
    showTop3(categoryDropDown.value, areaDropDown.value);
    bestAtPrice(areaDropDown.value)
})

categoryDropDown.addEventListener("change", () => {

    showTop3(categoryDropDown.value, areaDropDown.value);
});

showTop3(categoryDropDown.value, areaDropDown.value);


function bestAtPrice (area) {
    fetch(`http://localhost:3000/bollebasen/bestAtPrice?area=${area}`)
        .then(response => {
            if (!response.ok) {
                throw new Error("Kunne ikke hente data");
            }
            return response.json();
        })
        .then (statistics => {
            const bestAtThePrice = document.getElementById("bestValuePrice");
            const bestPriceBMO = statistics.map(statistic => {

                return {
                    name: statistic.name,
                    score: statistic.score,
                    price: statistic.price,
                    bestValueScore: statistic.score / statistic.price,
                    bynavn: statistic.bynavn
                }
                })
            bestPriceBMO.sort((a,b) => {
                return b.bestValueScore - a.bestValueScore
            })
            console.log(bestPriceBMO)
            const bestValueForBMO = bestPriceBMO[0];
            bestAtThePrice.textContent = bestValueForBMO.name + ": Pris: " + bestValueForBMO.price + " kr. ";
})}
bestAtPrice(areaDropDown.value)



function excelBMOData () {
    fetch("Bollebasen%20filer/BMO_data.csv")
        .then(response => {
            if (!response.ok) {
                throw new Error("Kunne ikke hente data");
            }
            return response.text();
            })
        .then(data => {
            // splitter dataen ved linjeskift, og laver hver row til et array
            const rows = data.split("\n");
            // splitter og opdeler i kolonnenavne/overskrifter
            const coloums = rows[0].split(";");

            // springer første række over, opdeler de resterende rækker i kolonner
            const excelData = rows.slice(1).map(row => row.split(";"));

            new gridjs.Grid({
                columns: coloums,
                data: excelData,
                search: true,
                sort: true,
                language: {
                    search: {
                        placeholder: "Søg her..."
                    }
                }
            }).render(document.getElementById("excelTable"))
            console.log(excelData)
        });
}


excelBMOData()
/*  Nedenstående er gemt til at hente og lave en chart
fetch("http://localhost:3000/bollebasen/top3")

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
*/