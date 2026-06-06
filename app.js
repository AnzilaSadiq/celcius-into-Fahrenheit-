function temperature() {
    let input = document.querySelector('#inp').value;
    let result = document.querySelector('#result');

    let conversion = (input * 9 / 5) + 32;
    result.innerHTML = `Fahrenheit (°F) ${conversion}`;

        if (!input) {
        alert("Pleae enter a degree in celcius");
        result.innerHTML = "";

    }
}
