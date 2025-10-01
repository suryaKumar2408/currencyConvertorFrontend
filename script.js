document.getElementById('convertButton').addEventListener('click', function () {
    // Get the values from the form
    const fromCurrency = document.getElementById('from').value;
    const toCurrency = document.getElementById('to').value;
    const amount = parseFloat(document.getElementById('amount').value);

    if (!amount || isNaN(amount) || amount <= 0) {
        alert("Please enter a valid amount.");
        return;
    }

    // Prepare the request payload
    const requestBody = {
        from: fromCurrency,
        to: toCurrency,
        amount: amount
    };

    // Send POST request to your backend API
    fetch('http://localhost:8080/api/convert', {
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
            // Display the converted amount
            document.getElementById('convertedAmount').innerText = data.convertedAmount.toFixed(2);
        }
    })
    .catch(error => {
        alert("An error occurred. Please try again.");
        console.error("Error:", error);
    });
});
