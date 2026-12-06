// Områder man kan vælge: Jylland, Sjælland, Fyn, Bornholm, København, Flere lokationer, Øvrige danske øer og udlandet
const valgtOmraade ="Jylland"

// Henter og viser fremtidige lokationer
function getFutureLocations(omraade) {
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
            console.log(result);
            getVotingResults("votingOmraade", valgtOmraade);
        })
}


// Se hvor mange stemmer hver cafe har
function getVotingResults (endpoint, location) {
    let url;

   if (endpoint === 'votingNavn') {
       url = 'http://localhost:3000/fremtidigLokation/votingNavn?by_navn=' + location;

   }

   else if (endpoint === 'votingOmraade') {
        url = 'http://localhost:3000/fremtidigLokation/votingOmraade?omraade='+location;

   }

   fetch(url)
    .then(res => res.json())
    .then(votingResults => {
        console.log(votingResults);

    const container = document.querySelector('#votingResults');

    container.replaceChildren();

    votingResults.forEach(votingResult => {
        const result = document.createElement('p');
        result.textContent = votingResult.navn + " - " + votingResult.antal_stemmer + " stemmer";
        container.appendChild(result);
    })
    })


}
getFutureLocations(valgtOmraade);
getVotingResults("votingOmraade",valgtOmraade);