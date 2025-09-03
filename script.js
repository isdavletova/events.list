
function addEvent() {
    let name = document.getElementById('eventName').value;
    let location = document.getElementById('eventLocation').value;
    let image = document.getElementById('eventImage').value;
    let description = document.getElementById('eventDescription').value;
    
    if (!name || !location || !image || !description) {
        alert('Please enter something');
        return;
    }

    let eventList = document.getElementById('eventList');
    eventList.innerHTML += `
        <div class="bg-purple-100 p-6 rounded-lg flex flex-col items-center text-center text-lg w-full">
            <img src="${image}" alt="Event Image" class="w-full h-60 object-cover rounded mb-4">
            <h3 class="text-2xl font-bold">${name}</h3>
            <p class="text-lg text-gray-600">${location}</p>
            <p class="text-lg">${description}</p>
            <button onclick="this.parentElement.remove()" class="mt-4 bg-purple-800 text-white px-4 py-2 rounded">Remove</button>
        </div>
    `;

    document.getElementById('eventName').value = '';
    document.getElementById('eventLocation').value = '';
    document.getElementById('eventImage').value = '';
    document.getElementById('eventDescription').value = '';
}
