// Donation for the flooded area of Noakhali 
document.getElementById('btn-noa-donate')
    .addEventListener('click', function(event){
        event.preventDefault();

        // Donation amount for Noakhali
        const donationAmount = inputFieldValue('noa-donation-amount');
        // Total donation Fund for Noakhali
        const currentBalance = textValue('noakhali-balance');
        // Total account balance
        const netBalance = textValue('net-balance');

        if (isNaN(donationAmount) === true) {
            // Show the Failed modal
            document.getElementById('fail-message').innerText = 'Please enter the amount you want to donate';
            const dialogFail = document.getElementById('failed_modal');
            dialogFail.showModal();
        }
        else if (donationAmount > netBalance) {
            // Show the Failed modal
            document.getElementById('fail-message').innerText = 'You have insufficient account balance';
            const dialogFail = document.getElementById('failed_modal');
            dialogFail.showModal();
            // Clear the input field
            clearInputField('noa-donation-amount');
        }
        else {
            // New Donation fund & Account Balance
            const newDonationAmount = currentBalance + donationAmount;
            const newNetBalance = netBalance - donationAmount;

            // Showing the new balances
            document.getElementById('noakhali-balance').innerText = newDonationAmount;
            document.getElementById('net-balance').innerText = newNetBalance;

            // Clear the input field
            clearInputField('noa-donation-amount');

            // Show the Successful modal
            const dialog = document.getElementById('success_modal');
            dialog.showModal();

            // Send the info to the history section
            const div = document.createElement('div');
            div.classList.add('border', 'border-[#111111]/10', 'rounded-2xl', 'p-8');
            const currentDate = new Date();

            div.innerHTML = `
                <h2 class="text-xl font-bold mb-4">${donationAmount} Taka is Donated for famine-2025 at Noakhali, Bangladesh</h2>
                <p class="font-light text-[#111111]/70">
                    Date : ${currentDate}
                </p>
            `;

            document.getElementById('history-container').appendChild(div);
        }        
    })