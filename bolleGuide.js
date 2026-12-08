// Områder man kan vælge: Jylland, Sjælland, Fyn, Bornholm, København, Flere lokationer, Øvrige danske øer og udlandet
// Truncate table -- bruges til at nulstille scoren
const valgtOmraade ="Sjælland"
// valgte at gå fra område til bynavn så admin mere kan
// Kig i MySQL for by-navne
const valgtBy_navn = "Nørrebro"

// Henter og viser fremtidige lokationer
/*function getFutureLocations(omraade) {
    fetch('http://localhost:3000/fremtidigLokation/valgtOmraade?omraade='+omraade)
        .then(res => res.json())
        .then(locations => {

            const container = document.querySelector('#futureLocations');

            locations.forEach(location => {
                const cafe = document.createElement('p');
                cafe.textContent = location.navn;
                container.appendChild(cafe);

                const voteButton = document.createElement('button');
                voteButton.textContent = 'Stem';
                container.appendChild(voteButton);

                voteButton.addEventListener('click', () => {
                    submitVote(location.lokation_id);
                })
            })

        })
}

 */

function getFutureLocations(by_navn) {
    fetch('http://localhost:3000/fremtidigLokation/valgtBy_navn?by_navn='+by_navn)
        .then(res => res.json())
        .then(locations => {

            const container = document.querySelector('#futureLocations');

            locations.forEach(location => {
                const cafe = document.createElement('p');
                cafe.textContent = location.navn;
                container.appendChild(cafe);

                const voteButton = document.createElement('button');
                voteButton.textContent = 'Stem';
                container.appendChild(voteButton);

                voteButton.addEventListener('click', () => {
                    submitVote(location.lokation_id);
                })
            })

        })
}


// Registrerer en stemme
function submitVote(lokationId) {
    fetch('http://localhost:3000/fremtidigLokation/vote', {
        method: 'POST',
        headers: {
            "content-type": "application/json",
        },
        body: JSON.stringify({
            lokation_id: lokationId
        })
    })
        .then(res => res.text())
        .then(result => {

            getVotingResults("votingByNavn", valgtBy_navn);
        })
}


// Se hvor mange stemmer hver cafe har
function getVotingResults (endpoint, location) {
    let url;

   if (endpoint === 'votingByNavn') {
       url = 'http://localhost:3000/fremtidigLokation/votingByNavn?by_navn=' + location;

   }

   else if (endpoint === 'votingOmraade') {
        url = 'http://localhost:3000/fremtidigLokation/votingOmraade?omraade='+location;

   }

   fetch(url)
    .then(res => res.json())
    .then(votingResults => {


    let totalVotes = 0;
        votingResults.forEach(votingResult => {
            totalVotes = totalVotes + votingResult.antal_stemmer;
        })



    const container = document.querySelector('#votingResults');

    container.replaceChildren();

        const heading = document.createElement('h3');

        heading.textContent = location + " - " + totalVotes + " stemmer i alt";

        container.appendChild(heading);

    votingResults.forEach(votingResult => {

        let percentage = 0;

        if (totalVotes > 0) {
            percentage = (votingResult.antal_stemmer / totalVotes) * 100;
        }


        const result = document.createElement('p');
        result.textContent = votingResult.navn + " - " + votingResult.antal_stemmer + " stemmer " + percentage.toFixed(1) + " %";
        container.appendChild(result);
        const progressBar = document.createElement('div');
        const progressFill = document.createElement('div');

        progressBar.className = "progress-bar";
        progressFill.className = "progress-fill";

        progressFill.style.width = percentage + "%";

        progressBar.appendChild(progressFill);
        container.appendChild(progressBar);


        const voteButton = document.createElement('button');
        voteButton.textContent = 'Stem';
        container.appendChild(voteButton);

        voteButton.addEventListener('click', () => {
            submitVote(votingResult.lokation_id);
        })
    })
    })


}
getVotingResults("votingByNavn",valgtBy_navn);