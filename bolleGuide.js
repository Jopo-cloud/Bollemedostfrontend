
function getFutureLocations () {
    fetch('http://localhost:3000/fremtidigLokation')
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
                console.log(location.lokation_id);
            })
        })
        })
}
getFutureLocations();

// Højeste Rated BMO

function bmo () {
    fetch('http://localhost:3000/bmo')
        .then(res => res.json())
        .then(locations => { const container = document.querySelector('#bmo');
            locations.forEach(location => {
                const cafe = document.createElement('p');
                cafe.textContent = `${location.Navn}, ${location.By},${location.BMO_Score}`;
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
                cafe.textContent = `${location.Navn}, ${location.By},${location.Smor_rating}`;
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
                cafe.textContent = `${location.Navn}, ${location.By},${location.Ost_rating}`;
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
                cafe.textContent = `${location.Navn}, ${location.By},${location.Kaffe_rating}`;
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
                cafe.textContent = `${location.Navn}, ${location.By},${location.sodt_rating}`;                container.appendChild(cafe);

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
                cafe.textContent = `${location.Navn}, ${location.By},${location.KIT_score}`;
                container.appendChild(cafe);

            });
        })
        .catch(err => console.error(err));
}
topKitScore();
