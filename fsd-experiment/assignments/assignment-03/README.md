# Assignment 03: Static File and Custom Header Server

## Aim
To create a Node.js HTTP server that handles different routes and sends custom response headers.

## Technologies Used
- Node.js
- HTTP Module
- JavaScript
- JSON
- HTML

## Routes
1. GET / - Displays a plain text welcome message.
2. GET /about - Displays HTML content with a custom X-Course header.
3. GET /info - Returns server and request information in JSON format.
4. Invalid route - Returns a 404 Not Found response.

## Testing
- Tested the home route and received 200 OK.
- Tested the About route and verified the X-Course: FSD header.
- Tested the Info route and received valid JSON.
- Tested an invalid route and received 404 Not Found.
- Verified the Cache-Control response header.

## Result
Successfully developed and tested a Node.js HTTP server with multiple routes and custom response headers.