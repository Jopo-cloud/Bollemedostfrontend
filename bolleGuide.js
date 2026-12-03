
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