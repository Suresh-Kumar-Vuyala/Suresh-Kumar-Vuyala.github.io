function startUserActivityTracker() {

  /**
   * --- Page View Tracker ---
   * Fires once the page's HTML is loaded and logs the "view" event.
   */
  document.addEventListener('DOMContentLoaded', () => {
    const timestamp = new Date().toISOString();
    const eventType = 'view';
    const eventObject = `Page: "${document.title}"`;
    console.log(`${timestamp}, ${eventType}, ${eventObject}`);
  });

  /**
   * --- Global Click Event Tracker ---
   * Captures every click on any element in the document.
   */
  document.addEventListener('click', (event) => {
    const timestamp = new Date().toISOString();
    const eventType = 'click';
    const targetElement = event.target;
    // Determine a user-friendly name for the clicked object using a helper function.
    const eventObject = getEventObjectType(targetElement);

    // Print the formatted log to the console.
    console.log(`${timestamp}, ${eventType}, ${eventObject}`);
  });

}

/**
 * Helper function to determine a user-friendly name for the clicked HTML element,
 * tailored for the profile page structure.
 * @param {HTMLElement} element - The element that was clicked.
 * @returns {string} A descriptive string for the event object.
 */
function getEventObjectType(element) {
  // Check for specific, meaningful parent elements first.
  if (element.closest('.github-btn')) {
    return 'GitHub Button';
  }
  if (element.closest('.profile-btn')) {
    return 'Coding Profile Button';
  }
  if (element.closest('.social-links')) {
    return 'Social Media Link';
  }
  if (element.closest('.skill-tag')) {
    return 'Skill Tag';
  }
  if (element.closest('.profile-picture')) {
    return 'Profile Picture';
  }

  // If no specific parent is found, check the element's own tag.
  const tagName = element.tagName.toLowerCase();
  switch (tagName) {
    case 'h1':
    case 'h2':
    case 'h3':
    case 'p':
      return 'Text';
    case 'a':
      return 'Link';
    case 'i':
        return 'Icon';
    case 'header':
    case 'main':
    case 'section':
    case 'footer':
        if(element.id) {
            return `Layout Section (#${element.id})`
        }
        return 'Layout Section';
    default:
      // As a fallback, return the capitalized tag name.
      return element.tagName;
  }
}

// Start the event tracking as soon as the script loads.
startUserActivityTracker();