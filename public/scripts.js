/* JavaScript */

// Example function to handle errors globally
window.onerror = function(message, source, lineno, colno, error) {
  console.error('Error occurred: ', message);
  // Send error details to a server-side logging service
};

// Example function for AJAX request with error handling
function fetchData(url) {
  return fetch(url)
    .then(response => {
      if (!response.ok) {
        throw new Error('Network response was not ok');
      }
      return response.json();
    })
    .catch(error => {
      console.error('Fetch error: ', error);
      // Handle error appropriately
    });
}

// DOMContentLoaded event to initialize scripts
document.addEventListener('DOMContentLoaded', function() {
  console.log('Document fully loaded and parsed');
  // Initialize any components or event listeners here
});