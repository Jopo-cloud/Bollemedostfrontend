// Områder man kan vælge: Jylland, Sjælland, Fyn, Bornholm, København, Flere lokationer, Øvrige danske øer og udlandet
// Truncate table -- bruges til at nulstille scoren
const valgtOmraade ="Sjælland"
// valgte at gå fra område til bynavn så admin mere kan
// Kig i MySQL for by-navne
// Det skal være administrativt at ændre bydel, så brugeren blot skal stemme på cafeen i den valgte bydel.
// Har lavet det så man kan stemme flere gange, ellers ville det ikke give mening ift. test.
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

        const locationSpan = document.createElement('span');
        locationSpan.classList.add('location');
        locationSpan.textContent = location;

        heading.appendChild(locationSpan);
        heading.append(" - " + totalVotes + " stemmer i alt");

        container.appendChild(heading);

    votingResults.forEach(votingResult => {

        let percentage = 0;

        if (totalVotes > 0) {
            percentage = (votingResult.antal_stemmer / totalVotes) * 100;
        }


        const result = document.createElement('p');
        result.textContent = votingResult.navn + " - " + votingResult.antal_stemmer + " stemmer ";
        container.appendChild(result);
        const progressBar = document.createElement('div');
        const progressFill = document.createElement('div');

        progressBar.className = "progress-bar";
        progressFill.className = "progress-fill";

        progressFill.style.width = percentage + "%";
        progressFill.textContent = percentage.toFixed(1) + "%";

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


// Højeste Rated BMO

function bmo () {
    fetch('http://localhost:3000/bmo')
        .then(res => res.json())
        .then(locations => { const container = document.querySelector('#bmo');
            locations.forEach(location => {
                const cafe = document.createElement('p');
                const cafeName = document.createElement('span');
                cafeName.classList.add('cafe-name');
                cafeName.textContent = location.Navn;

                cafe.appendChild(cafeName);
                cafe.append(`, ${location.By}, ${location.BMO_Score}`);
                container.appendChild(cafe);

            });
        })
        .catch(err => console.error(err));
}
bmo();

// Højeste rated Smør
function topSmor () {
    fetch('http://localhost:3000/topSmor')
        .then(res => res.json())
        .then(locations => { const container = document.querySelector('#topSmor');
            locations.forEach(location => {
                const cafe = document.createElement('p');
                const cafeName = document.createElement('span');
                cafeName.classList.add('cafe-name');
                cafeName.textContent = location.Navn;

                cafe.appendChild(cafeName);
                cafe.append(`, ${location.By}, ${location.Smor_rating}`);
                container.appendChild(cafe);

            });
        })
        .catch(err => console.error(err));
}
topSmor();

// Højeste rated Ost
function topOst () {
    fetch('http://localhost:3000/topOst')
        .then(res => res.json())
        .then(locations => { const container = document.querySelector('#topOst');
            locations.forEach(location => {
                const cafe = document.createElement('p');
                const cafeName = document.createElement('span');
                cafeName.classList.add('cafe-name');
                cafeName.textContent = location.Navn;

                cafe.appendChild(cafeName);
                cafe.append(`, ${location.By}, ${location.Ost_rating}`);
                container.appendChild(cafe);

            });
        })
        .catch(err => console.error(err));
}
topOst();

// Bedste rated Kaffe
function topKaffe () {
    fetch('http://localhost:3000/topKaffe')
        .then(res => res.json())
        .then(locations => { const container = document.querySelector('#topKaffe');
            locations.forEach(location => {
                const cafe = document.createElement('p');
                const cafeName = document.createElement('span');
                cafeName.classList.add('cafe-name');
                cafeName.textContent = location.Navn;

                cafe.appendChild(cafeName);
                cafe.append(`, ${location.By}, ${location.Kaffe_rating}`);
                container.appendChild(cafe);

            });
        })
        .catch(err => console.error(err));
}
topKaffe();

// Bedste rated Sødesag
function topSode () {
    fetch('http://localhost:3000/topSode')
        .then(res => res.json())
        .then(locations => { const container = document.querySelector('#topSode');
            locations.forEach(location => {
                const cafe = document.createElement('p');
                const cafeName = document.createElement('span');
                cafeName.classList.add('cafe-name');
                cafeName.textContent = location.Navn;

                cafe.appendChild(cafeName);
                cafe.append(`, ${location.By}, ${location.sodt_rating}`);
                container.appendChild(cafe);

            });
        })
        .catch(err => console.error(err));
}
topSode();

//Bedste sted med højste KIT_score (helhedsoplevles)
function topKitScore () {
    fetch('http://localhost:3000/topKitScore')
        .then(res => res.json())
        .then(locations => { const container = document.querySelector('#topKitScore');
            locations.forEach(location => {
                const cafe = document.createElement('p');
                const cafeName = document.createElement('span');
                cafeName.classList.add('cafe-name');
                cafeName.textContent = location.Navn;

                cafe.appendChild(cafeName);
                cafe.append(`, ${location.By}, ${location.KIT_score}`);
                container.appendChild(cafe);

            });
        })
        .catch(err => console.error(err));
}
topKitScore();
