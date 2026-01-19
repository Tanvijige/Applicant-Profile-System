const express = require("express"); // Import Express framework
const app = express(); // Create Express application
const port = 3000; // Server port number

const path = require("path"); // Node.js path module

const { v4: uuidv4 } = require("uuid"); // Generate unique IDs
const methodOverride = require("method-override"); // Enable PUT/PATCH/DELETE via forms

app.use(methodOverride("_method")); // Override HTTP methods using ?_method

// Set EJS as view engine
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views")); // Views directory

// Serve static files (CSS, JS, images)
app.use(express.static(path.join(__dirname, "public")));

// Parse form data
app.use(express.urlencoded({ extended: true }));

// Home route
app.get("/", (req, res) => {
    res.send("Response get !!!");
});

// Temporary in-memory data (acts like a database)
let posts = [
    { id: uuidv4(), username: "Tanvi Jige", content: "I love Coding" },
    { id: uuidv4(), username: "Arpita Gunjal", content: "Hard Working" },
    { id: uuidv4(), username: "Viraj Mohite", content: "I got selected" }
];

// Show all posts
app.get("/posts", (req, res) => {
    res.render("index.ejs", { posts });
});

// Show form to create new post
app.get("/posts/new", (req, res) => {
    res.render("new.ejs");
});

// Create new post
app.post("/posts", (req, res) => {
    const { username, content } = req.body;
    posts.push({ id: uuidv4(), username, content });
    res.redirect("/posts");
});

// Show single post details
app.get("/posts/:id", (req, res) => {
    const post = posts.find(p => p.id === req.params.id);
    res.render("show.ejs", { post });
});

// Show edit form
app.get("/posts/:id/edit", (req, res) => {
    const post = posts.find(p => p.id === req.params.id);
    res.render("edit.ejs", { post });
});

// Update post content
app.patch("/posts/:id", (req, res) => {
    const post = posts.find(p => p.id === req.params.id);
    post.content = req.body.content;
    res.redirect("/posts");
});

// Delete post
app.delete("/posts/:id", (req, res) => {
    posts = posts.filter(p => p.id !== req.params.id);
    res.redirect("/posts");
});

// Start server
app.listen(port, () => {
    console.log("Server running on port 3000");
});
