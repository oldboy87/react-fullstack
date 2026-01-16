========
REFLECTIONS
========

- Forms
  -Started off by just importing code from previous guestbook assignment, mainly for practicising css with.

- Map Screen:
  -Got a google maps style map working with css, however I am having trouble working out how to do a fullscreen version. I can do so wit hscrolling, but if I want associated div and image to fit window dynamically, I am lacking information for that. There is also an issue with the contestant markers maintaining correct position when attempting this. I wanted it more so if using mobile, using a media query the map will be fullscreen with modal forms whenever user clicks on a marker. I will put this on hold and for now stick with a fixed size and just ensure positioning on screen makes sense for mobile devices (if for both landscape and portrait, that'd be great). May be able to have two sizes for the map without causing myself too many problems. UPDATE: Adding extra div allowed resizing just fine, although not in a particularly dynamic way.
  -Would like to focus screen on map marker. Tested with a href="contestant-test01" but doesn't seem to work. Need something more bespoke I think.

========
GIT existing project:

git init
git remote add origin
git add
git commit
git push -u origin main
^upstream
(branches also need upstream)

========

# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) (or [oxc](https://oxc.rs) when used in [rolldown-vite](https://vite.dev/guide/rolldown)) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.

===Manny's Server Refresh=== (some brackets here are a bit funky)
-npm init -y
-npm i express cors pg dotenv
-env, gitignore
-server.js, dbConnections.js
-package.json -> "type":"module", "dev": "node --watch server.js" <--- don't think .js is needed>
-server.js: import express, cors, const app = express(), app.use(express.json()), app.use(cors()), const PORT = 8080, app.lsiten(PORT, ()=>{console.info('Server API is running on port ${PORT}`))}
-server.js: app.get("/", (req, res) => {res.json({Welcome to root route})})

-server.js: app.get("/param", async (req, res) => {
const query = await db.query(`query here`);
res.json(query);
})

!!! NOTE = with db queries, AS = alias !!!

-dbConnections: import dotenv, import pg, dotenv.config(), const db = new pg.Pool({connectionString:<transaction poole + password env ref>})

supabase -> <connect>, transaction pooler

!!! ensure db from dbConnections is exported and imported !!!

LOOK-UP "Try it" = try {nonExistentFunction(); } catch (error) {console.error(error);}}

get example: biscuits AND data (look in the server.js file on git)

==========================
=== ASSIGNMENT OUTLINE ===
==========================

Build a Database-Driven React App
Overview
Creating and maintaining applications that submit and retrieve information from a database is a fundamental part of web development. Many of the websites and apps we use every day—such as Facebook, Instagram, WordPress, Trello, Moodle, banking apps, Eventbrite, and various fitness-tracking tools—are, at their core, database-driven applications.

Over the next few weeks, you will be tasked with creating a series of database-driven apps with increasing levels of complexity and functionality. You have the freedom to interpret this task in a way that suits your interests and creativity. Whether you choose to build a blog, a recipe-sharing platform, a book/movie/TV tracker, a habit tracker, a sports discussion board, or any other application idea you have, the goal is to apply the concepts you’ve learned and solidify your understanding of how data can be stored, retrieved and manipulated within web applications.

Topics
React Forms
Node.js: Express servers, routing
Databases: PostgreSQL, Supabase
Relational databases
React Router
Resources
React: Forms
Express Docs: app.get()
Express Docs: app.post()
Express Docs
Express Routing
PostgreSQL Tutorial
W3: SQL Joins
React Router: Tutorial
React Router: Quick Start
Instructions
User Stories
🐿️ As a user, I want the app to be fast and responsive so that I can browse without delays.
🐿️ As a user, I want to read and add posts so that I can interact with the community.
🐿️ As a user, I want a simple and intuitive form for creating new posts so that the process feels effortless.
🐿️ As a user, I want to view multiple pages so that I can easily find the content I’m looking for.
🐿️ As a developer, I want to build a database schema and seed the database with realistic data for accurate testing and development.
🐿️ As a user, I want to be able to view all of the posts within the database so that I can explore all available content.
🐿️ As a developer, I want to use .map() to display all posts to efficiently display fetched data.
🐿️ As a developer, I want to poll my database to render any new data stored in there efficiently.
Requirements
🎯 Create a client using React.
🎯 Use Express to create your server, using both GET and POST endpoints.
🎯 Build a React form for users to create posts.
🎯 Create multiple pages using React Router.
🎯 Design a database schema, and seed the database with some realistic data.
🎯 Use SQL to retrieve posts from the database in your Express server.
🎯 Display all posts using .map().
🎯 Use an interval and useEffect() to poll your database.
How to Deploy
This week we need to deploy our React app and our server separately, much like how we did it in week 4, but with some slightly different steps.

The following is for deploying a mono-repo, meaning both the client and the server files are in one folder together. If you’ve not made a mono-repo, the deployment instructions are the same, except you don’t have to alter the ‘root directory’.

Deploying the Server
Let’s deploy the server so we can change over any client-side fetch links to the correct URL before we deploy it. First, ensure that everything is pushed to GitHub.

Click ‘+ New’ and choose ‘Web Service’.
If you haven’t already, connect your GitHub repositories to Render. Select the intended project and click ‘Connect →’.
Now, we should see a page with a few sections. Here’s what we need for the server side:
Root Directory: server (or whatever you named the server)
Start Command: node server
Environment variables: add anything in your server-side .env file in here.
Now, you can ‘Deploy Web Service’!
Check your server is working as expected, and make sure to change any localhost links in your client-side code for the render server URL.
Deploying the Client
Ensure that everything is pushed to GitHub. You can use either Render or Vercel to deploy your client and Render to deploy your server.

Vercel
Click ‘Add New…’ and then select ‘Project’.
‘Import’ the project, and then ensure the ‘Framework Preset’ is ‘Vite’.
‘Edit’ the Root Directory to be ‘client’ (or whatever you named the client file in your project repo).
Click the ‘Build and Output Settings’ drop-down menu and select ‘Override’ on ‘Build Command’ and ‘Install Command’.
Build Command: npm run build
Install Command: npm install
In the ‘Environment Variables’ drop-down menu, add anything from your client-side .env file here.
Render
Click ‘+ New’ and choose ‘Static Site’.
Select the same project and click ‘Connect →’.
Here is what we need on the options page:
Build Command: npm install && npm run build (or npm install; npm run build, as should be pre-filled in for you)
Publish directory: dist
Environment variables: add anything in your client-side .env file in here.
Now, you can ‘Deploy Static Site’!
Stretch Goals
To achieve an 8/8 in your assignment, aim to achieve all of the requirements, plus some extra goals for each section of the marking rubric. This can be excellence in styling or something that demonstrates creativity or innovation in the week’s topics.

Below are some examples of stretch goals and user stories that you could add to your project, but are not expected to.

Stretch User Stories
🐿️ As a user, I want to access different posts through dynamic pages so that navigation feels smooth.
🐿️ As a user, I want to explore posts by category using dedicated routes so that I can easily find content that interests me.
🐿️ As a user, I want to be able to delete my posts so that I can manage my content and remove anything I no longer want to share.
🐿️ As a user, I want to like posts, increasing their like count, so that I can express my appreciation for content I enjoy.
🐿️ As a user, I want to filter posts based on different criteria so that I can quickly find the most relevant content for me.
Stretch Requirements
🏹 Create dynamic pages using react-router.
🏹 Use react-router to create a dedicated route for the categories
For example, /posts/:categoryName.
🏹 Allow users to delete posts.
🏹 Add ‘like’ functionality on posts.
🏹 Create additional SQL queries to show filtered posts.
Reflection
Please also provide an assignment reflection in your project README.md file.

Required
🎯 What requirements did you achieve?
🎯 Were there any requirements or goals that you were unable to achieve?
🎯 If so, what was it that you found difficult about these tasks?
Optional
🏹 Feel free to add any other reflections you would like to share about your submission, for example:

Requesting feedback about a specific part of your submission.
What useful external sources helped you complete the assignment (e.g Youtube tutorials)?
What errors or bugs did you encounter while completing your assignment? How did you solve them?
What went really well and what could have gone better?
Submission Instructions
Please submit the server URL, client URL, your GitHub repository link and a screenshot of your Database Schema (and Query Editor, if it was used).

How to send your database schema:
In Supabase, select the project you have connected to this application.
In the menu, go to ‘Database’.
Then, go to ‘Schema Visualiser’.
Take a screenshot of the tables you’ve used and save it in your files.
On Moodle, in your submission, click the image icon and follow the instructions.
