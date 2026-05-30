async function convert() {
    if(document.getElementById("amount").value==""){
        alert("Enter the amount....");
    }

    try {
        let value =document.getElementById("amount").value;

        let from = document.getElementById("from").value;
        let to = document.getElementById("to").value;

        let response = await fetch(`https://open.er-api.com/v6/latest/${from}`);

        let data = await response.json();

        let rate = data.rates[to];

        let total = value * rate;

        document.getElementById("total").value = total.toFixed(2);

    } catch (error) {
        console.log(error);
    }
}