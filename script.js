const BACKEND_URL = "https://currencyconvertorbackend-1.onrender.com/api/convert"; // Render backend

document.getElementById('convertButton').addEventListener('click', function () {
    const fromCurrency = document.getElementById('from').value;
    const toCurrency = document.getElementById('to').value;
    const amount = parseFloat(document.getElementById('amount').value);

    if (!amount || isNaN(amount) || amount <= 0) {
        alert("Please enter a valid amount.");
        return;
    }

    const requestBody = {
        from: fromCurrency,
        to: toCurrency,
        amount: amount
    };

    fetch(BACKEND_URL, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify(requestBody),
    })
    .then(response => response.json())
    .then(data => {
        if (data.error) {
            alert(data.error);
        } else {
            document.getElementById('convertedAmount').innerText = data.convertedAmount.toFixed(2);
        }
    })
    .catch(error => {
        alert("An error occurred. Please try again.");
        console.error("Error:", error);
    });
});

