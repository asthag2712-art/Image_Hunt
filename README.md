# Image Search Engine

## Overview
Image Search Engine is a simple frontend web application that allows users to search for images using the Unsplash API. Users can enter a keyword, view image results in a responsive grid layout, and load additional images using the **Show More** button.

## Features
- Search images by keyword
- Responsive image gallery layout
- Direct links to original Unsplash image pages
- Show More functionality for loading additional results
- Attractive UI with a custom watercolor background
- Hover effects for images and buttons

## Project Structure

```text
Image_Project/
│
├── Image.html          # Main HTML page
├── style.css           # Styling for the application
├── script.js           # JavaScript logic and API integration
├── pngtree-background-with-a-texture-of-purple-and-blue-watercolor-image_13920334.png
└── Screenshots/
    ├── Screenshot 2026-05-30 143514.png
    └── Screenshot 2026-05-30 143550.png
```

## Technologies Used
- HTML5
- CSS3
- JavaScript (ES6)
- Unsplash API

## How It Works
1. User enters a search term.
2. JavaScript sends a request to the Unsplash Search API.
3. Returned images are displayed in a grid.
4. Clicking an image opens the original Unsplash page.
5. The **Show More** button loads additional results.

## Setup Instructions

1. Clone or download the project.
2. Open `script.js`.
3. Replace the API key with your own Unsplash Access Key if required.
4. Open `Image.html` in a browser.

## Screenshots

### Home Page
![Home Page](Screenshots/Screenshot%202026-05-30%20143514.png)

### Search Results
![Search Results](Screenshots/Screenshot%202026-05-30%20143550.png)

## Notes
- Ensure a valid Unsplash API access key is configured.
- Internet connectivity is required for fetching images.
- The API URL in `script.js` may need correction if search requests are not working.

## Future Improvements
- Add image download functionality
- Improve mobile responsiveness
- Add loading indicators
- Add dark/light theme support
- Implement error handling for failed API requests

## Author
Created as a frontend JavaScript project demonstrating API integration and dynamic image rendering.
