// Donation Process for Feni
document.getElementById('btn-feni-donate')
    .addEventListener('click', function(event){
        event.preventDefault();

        const donationAmount = inputFieldValue('feni-donation-amount');
        const feniBalance = textValue('feni-balance');
        const netBalance = textValue('net-balance');

        if (isNaN(donationAmount) === true){
            // Show the failed modal
            document.getElementById('feni-fail-message').innerText = 'Please enter the amount you want to donate';
            const dialogFail = document.getElementById('feni_failed_modal');
            dialogFail.showModal();
        }
        else if (donationAmount > netBalance){
            // Show the failed modal
            document.getElementById('feni-fail-message').innerText = 'You have insufficient account balance';
            const dialogFail = document.getElementById('feni_failed_modal');
            dialogFail.showModal();
            // Clear the input field
            clearInputField('feni-donation-amount');
        }
        else {
            const newFeniBalance = feniBalance + donationAmount;
            const newNetBalance = netBalance - donationAmount;

            document.getElementById('feni-balance').innerText = newFeniBalance;
            document.getElementById('net-balance').innerText = newNetBalance;

            // Clear the input field
            clearInputField('feni-donation-amount');

            // Show the success modal
            const dialogSuccess = document.getElementById('feni_success_modal');
            dialogSuccess.showModal();

            // Send the message to the history section
            const div = document.createElement('div');
            div.classList.add('border', 'border-[#111111]/10', 'rounded-2xl', 'p-8');
            const currentDate = new Date();

            div.innerHTML = `
                <h2 class="text-xl font-bold mb-4">${donationAmount} Taka is Donated for Flood Relief in Feni, Bangladesh</h2>
                <p class="font-light text-[#111111]/70">
                    Date : ${currentDate}
                </p>
            `;

            document.getElementById('history-container').appendChild(div);
        }
    })