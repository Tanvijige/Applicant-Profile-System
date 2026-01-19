Applicant Profile System

The Applicant Profile System is a simple web application built using Node.js, Express.js, and EJS.

It allows users to create, view, edit, and delete applicant profiles while understanding CRUD operations and RESTful routing.

🧠 Application Logic

🔹 Displaying Profiles (GET)

GET /posts
Renders the homepage and displays all applicant profiles using index.ejs.

GET /posts/:id
Displays details of a single applicant profile using a dynamically passed ID.

GET /posts/new
Shows the form to create a new applicant profile.

GET /posts/:id/edit
Displays the edit form for a specific applicant profile.

🔹 Creating a Profile (POST)
POST /posts
Creates a new applicant profile.
A UUID is generated to assign a unique ID to each profile.
The new profile is stored in a temporary in-memory array.
After creation, the user is redirected back to the main page to view the updated list.

🔹 Updating a Profile (PATCH)
HTML forms do not support PATCH requests directly, so method-override is used.
PATCH /posts/:id
Updates the content of an existing applicant profile.
After updating, the user is redirected to the main profiles page.

🔹 Deleting a Profile (DELETE)
DELETE /posts/:id
Deletes an applicant profile using its unique ID.
The profile is removed by filtering it out from the in-memory array.
The updated list of profiles is then displayed.

🔹 Server Setup
The server is started using app.listen() and runs on port 3000.
Static files such as CSS are served using Express middleware.
Form data is handled using express.urlencoded().

🛠️ Technologies Used
Node.js
Express.js
EJS
UUID
HTML \& CSS
Method-Override
Git \& GitHub

🎯 Purpose of the Project
To understand CRUD operations
To learn RESTful routing in Express
To work with EJS templates
To practice backend project structure
To gain hands-on experience with Git \& GitHub

//This will install all required packages listed in package.json.
npm install
//Start the Server:
node index.js

Server running on port 3000
