document.addEventListener('DOMContentLoaded', function() {
    const orderButton = document.getElementById('orderNowButton');
    
    if (orderButton) {
        orderButton.addEventListener('click', function() {
            // Redirect the user to the Freshkoo website
            window.location.href = 'https://www.freshkoo.com'; 
            
            console.log("Redirecting to www.Freshkoo.com for order.");
        });
    }
});