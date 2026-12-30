# Experiment 06: Serving Multiple HTML Pages

## Aim
To create a Node.js HTTP server that serves different HTML files using the HTTP, File System and Path modules.

## Technologies Used
- Node.js
- HTTP Module
- File System Module
- Path Module
- HTML

## Pages Created
1. Home Page - /
2. About Page - /about
3. Contact Page - /contact

## Implementation
The HTTP server maps different URL routes to separate HTML files stored in the pages directory and uses the fs module to read and serve the requested file.

## Testing
- Home page tested successfully.
- About page tested successfully.
- Contact page tested successfully.
- Invalid route returns a 404 error.

## Result
Successfully created and tested a Node.js server that serves multiple HTML pages using the File System module.
