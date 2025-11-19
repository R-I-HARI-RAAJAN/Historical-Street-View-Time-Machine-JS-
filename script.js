// Define the "world" map: an object where keys are location IDs and values are their properties.
const historicalMap = {
    'forum_entrance': {
        name: 'Roman Forum Entrance, 100 AD',
        description: 'You stand at the edge of the bustling Roman Forum. The air is thick with the sounds of commerce and politics.',
        image: 'images/forum_entrance.jpg',
        hotspots: [
            { text: 'Walk North: Towards the Rostra', target: 'forum_center', positionClass: 'north' },
            { text: 'Turn West: Temple of Saturn', target: 'temple_saturn', positionClass: 'west' }
        ]
    },
    'forum_center': {
        name: 'The Rostra and Comitium',
        description: 'This is the heart of Roman public life. Orators are giving speeches on the Rostra, surrounded by marble statues.',
        image: 'images/forum_center.jpg',
        hotspots: [
            { text: 'Go Back: Forum Entrance', target: 'forum_entrance', positionClass: 'south' },
            { text: 'Walk East: Towards the Basilica', target: 'basilica_julia', positionClass: 'east' }
        ]
    },
    'temple_saturn': {
        name: 'Temple of Saturn (Aerarium)',
        description: 'The ancient temple also houses the Roman state treasury (Aerarium). Guards stand watch on the massive stone steps.',
        image: 'images/temple_saturn.jpg',
        hotspots: [
            { text: 'Return to Forum', target: 'forum_entrance', positionClass: 'east' }
        ]
    },
    // Add more locations here...
};

// DOM Elements
const imageView = document.getElementById('current-view-image');
const locationName = document.getElementById('location-name');
const locationDescription = document.getElementById('location-description');
const hotspotsContainer = document.getElementById('hotspots-container');

// Function to update the view based on the location ID
function updateView(locationId) {
    const locationData = historicalMap[locationId];

    if (!locationData) {
        console.error('Location ID not found:', locationId);
        return;
    }

    // 1. Update the Main Image (Simulating the view change)
    imageView.style.opacity = '0'; // Fade out
    setTimeout(() => {
        imageView.src = locationData.image;
        imageView.style.opacity = '1'; // Fade in
    }, 500); // Wait for the fade out transition

    // 2. Update the Info Panel
    locationName.textContent = locationData.name;
    locationDescription.textContent = locationData.description;

    // 3. Clear and Recreate Hotspots (Simulating new paths)
    hotspotsContainer.innerHTML = ''; // Clear existing hotspots

    locationData.hotspots.forEach(hotspot => {
        const button = document.createElement('button');
        button.className = `hotspot ${hotspot.positionClass}`;
        button.textContent = hotspot.text;
        button.setAttribute('data-target', hotspot.target);

        // Add event listener to move to the new location
        button.addEventListener('click', () => {
            updateView(hotspot.target);
        });

        hotspotsContainer.appendChild(button);
    });
}

// Start the experience at the initial location
document.addEventListener('DOMContentLoaded', () => {
    updateView('forum_entrance');
});