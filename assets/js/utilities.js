// Style change when Button clicked
function activeButton(id) {
    document.getElementById('btn-donation').classList.remove('bg-[#00d3bb]');
    document.getElementById('btn-donation').classList.add('text-[#111111]/70');   
    document.getElementById('btn-history').classList.remove('bg-[#00d3bb]');
    document.getElementById('btn-history').classList.add('text-[#111111]/70');

    // active button color
    document.getElementById(id).classList.remove('text-[#111111]/70');
    document.getElementById(id).classList.add('bg-[#00d3bb]', 'text-[#111111]');
}


// Show Sections when Button Clicked
function showSection(id) {
    document.getElementById('donation-section').classList.add('hidden');
    document.getElementById('history-section').classList.add('hidden');

    // Show the section
    document.getElementById(id).classList.remove('hidden');
}


// Get the Input Field Value
function inputFieldValue(id) {
    const input = document.getElementById(id).value;
    const inputValue = parseFloat(input);
    return inputValue;
}


// Clear Input Field
function clearInputField(id) {
    document.getElementById(id).value = '';
}


// Get the Text Value
function textValue(id) {
    const text = document.getElementById(id).innerText;
    const textValue = parseFloat(text);
    return textValue;
}