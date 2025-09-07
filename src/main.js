// This file contains the JavaScript code for interactivity and dynamic content in the portfolio.

document.addEventListener('DOMContentLoaded', () => {
    const projectCards = document.querySelectorAll('.project-card');

    projectCards.forEach(card => {
        card.addEventListener('click', () => {
            const projectId = card.getAttribute('data-id');
            displayProjectDetails(projectId);
        });
    });
});

function displayProjectDetails(id) {
    // Logic to display project details based on the id
    console.log(`Displaying details for project ID: ${id}`);
    // You can implement a modal or a new section to show the project details
}