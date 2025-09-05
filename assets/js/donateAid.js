// Donation for Aid of the Quota movement's injured
document.getElementById('btn-quota-donate')
    .addEventListener('click', function(event){
        event.preventDefault();

        const donationAmount = inputFieldValue('quota-donation-amount');
        const quotaBalance = textValue('quota-balance');
        const netBalance = textValue('net-balance');

        if (isNaN(donationAmount) === true){
            // Show the failed modal
            document.getElementById('quota-fail-message').innerText = 'Please enter the amount you want to donate';
            const dialogFail = document.getElementById('quota_failed_modal');
            dialogFail.showModal();
        }
        else if (donationAmount > netBalance){
            // Show the failed modal
            document.getElementById('quota-fail-message').innerText = 'You have insufficient account balance';
            const dialogFail = document.getElementById('quota_failed_modal');
            dialogFail.showModal();
            // Clear the input field
            clearInputField('quota-donation-amount');
        }
        else {
            const newQuotaBalance = quotaBalance + donationAmount;
            const newNetBalance = netBalance - donationAmount;

            document.getElementById('quota-balance').innerText = newQuotaBalance;
            document.getElementById('net-balance').innerText = newNetBalance;

            // Clear the input field
            clearInputField('quota-donation-amount');

            // Show the success modal
            const dialogSuccess = document.getElementById('quota_success_modal');
            dialogSuccess.showModal();

            // Send the message to the history section
            const div = document.createElement('div');
            div.classList.add('border', 'border-[#111111]/10', 'rounded-2xl', 'p-8');
            const currentDate = new Date();

            div.innerHTML = `
                <h2 class="text-xl font-bold mb-4">${donationAmount} Taka is Donated for Aid for Injured in the Quota Movement, Bangladesh</h2>
                <p class="font-light text-[#111111]/70">
                    Date : ${currentDate}
                </p>
            `;

            document.getElementById('history-container').appendChild(div);
        }
    })