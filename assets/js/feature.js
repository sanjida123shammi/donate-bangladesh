// Show Donation Section
document.getElementById('btn-donation')
    .addEventListener('click', function(){
        activeButton('btn-donation');
        showSection('donation-section');
    })


// Show History Section
document.getElementById('btn-history')
    .addEventListener('click', function(){
        activeButton('btn-history');
        showSection('history-section');
    })