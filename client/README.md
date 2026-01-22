========
REFLECTIONS
========

- Forms
  -Started off by just importing code from previous guestbook assignment, mainly for practicising css with.

- Map Screen:
  -Got a google maps style map working with css, however I am having trouble working out how to do a fullscreen version. I can do so wit hscrolling, but if I want associated div and image to fit window dynamically, I am lacking information for that. There is also an issue with the contestant markers maintaining correct position when attempting this. I wanted it more so if using mobile, using a media query the map will be fullscreen with modal forms whenever user clicks on a marker. I will put this on hold and for now stick with a fixed size and just ensure positioning on screen makes sense for mobile devices (if for both landscape and portrait, that'd be great). May be able to have two sizes for the map without causing myself too many problems. UPDATE: Adding extra div allowed resizing just fine, although not in a particularly dynamic way.
  -Would like to focus screen on map marker. Tested with a href="contestant-test01" but doesn't seem to work. Need something more bespoke I think.

- Concept
  -Idea was for robots to have stats for strength, endurance and speed. The robots will move around randomly over time (viewable on teh map) and checks would be made on tehir proximity to other robots where stats are compared and damage is dealt to each other (higher strength inflicts more damage, endurance negates more damage, speed allows greater distance per movement). There would also be hordes of mutants that interact in a similar way.
  -I was considering a cron job to handle these automatic updates but decided it'd require less research in the limited timeframe for me to "fake" the server updating the database automatically, by having logic to trigger on the hour using Date.now(), where any actively running clients would handle updates to movement and stats and update the database, with a timestamp included on when database was updated. If say, no clients are active for a several hours/days/weeks etc, the next time a client is active a check will be made on how long since last timestamp on database and then simulate how many movements there would have been since then, checking proximity to other robots each time. If the duration is over a certain length, skip all that and just do one step that randomises health, movement etc but with the ranges being more dramatic.
  -Unfortunately, after a productive morning on friday, progress slowed to a crawl in the afternoon and evening, frustratingly down to fatigue and lack of sleep. I've decided to simplify it so stats beyond health are not factored into it. Might still keep them as data to display, but all that will be happening is random movement and random health adjustments.
  -There was also going to be light gameplay in form of betting on robots and if they survive the day, you get a pay out. This is also going to be massively simplified, where you can invest in a robot but that's pretty much it.

- Divs inside buttons. I wanted the entirety of each row in the robots table to be clickable. I think you can use eventlisteners in react just fine, but I was experimenting and put all teh div elements in each row in a button. Surprisingly, it seemed to work, although my css stylings didn't work properly. If I wanted the buttons to get as long as max-width allows, I would have to set it at a fixed measurement instead. Murmurs online were found that suggested this is indeed bad form, perhaps for this reason. It's also possible I didn't adjust my css properly! Anyway, for the sake of tiem, I'm going to just have the buttons contained within each individual div instead.

- UseMemo
  -Same as my react image gallery project, I'm using UseMemo while only kinda sorta understanding it. Again, it's doing the job and again with the error inititally displaying after the first time I click on table to sort (see: bottom of this list)
  -I've got three main components that I want displayed all the time, each with their own fetch. I feel as though just having one fetch would probably be the sensible thing to do, but it also feels like that would not be in the spirit of the class preparations/revisions on having multiple routs. Plus, I just want multiple routes!
  -In order for elements not in a particular route to disappear, I've included nested routes that basically just read params and feed back to their parents with useState. useMemo ensures the state is only updated if the params change. But I feel as though there's a more elegant solution.

# Cannot update a component (`MyRobots`) while rendering a different component (`MyRobotParams`). To locate the bad setState() call inside `MyRobotParams`, follow the stack trace as described in https://react.dev/link/setstate-in-render

- myStringSorter and myNumberSorter are methods I found from: https://dev.to/fpaghar/donesort-an-array-of-objects-ways-in-javascript-48hl

While I understand what they do, the structure is not what I'm used to. Is this an advanced form of arrow functions? While there is an example of a function on that website that does combine string and number, it's use case was different to mine and I didn't want to try and unpack it. Instead I tried figuring it out for myself based on the string and number examples separately, but alas failed. The closest I got I left as commented out code in MyRobots.jsx (at time of writing), below are attempts to translate it into javascript I'm more familiar with. Was I close at any point? XD

I think the problem I'm having is figuring out how to get the typeof getter(a)/getter(b). The function call looks like:

mySorter(robotsFetch, (g) => g.name, sort);

Arrow.... function? Constructed as am argument? What is this lunacy?!

Also didn't help that I couldn't figure out how to stick a console log in this thing!

# below are 2 attempts to turn this into a non-weird function:

const mySorter = (arr, getter, order = "asc") => {
console.error("mySorter:");
console.log(arr);
arr.sort(
(a, b) => {
console.log(getter(a));
console.log(typeof getter(a));
if (typeof getter(a) === "string") {
getter(b).localeCompare(getter(a));
} else {
getter(b) - getter(a);
}
},
(a, b) => {
getter(a).localeCompare(getter(b));
},
);
};

const mySorter = (arr, getter, order = "asc") => {
console.error("mySorter:");
console.log(arr);

    arr.sort((a, b) => {
      console.log(getter(a));
      console.log(typeof getter(a));
      if (typeof getter(a) === "string") {
        if (order === "desc") {
          getter(b).localeCompare(getter(a));
        } else {
          getter(a).localeCompare(getter(b));
        }
      } else {
        if (order === "desc") {
          getter(b) - getter(a);
        } else {
          getter(a) - getter(b);
        }
      }
    });

};

# END Non-Wierdify attempt ^

- Naming conventions:
  Naming things is usually the last thing I get right! This time I just want to point out that I recognise soem inconsistencies with singular and plural (setInvestorsFetch, setInvestorParams for example). Maybe I'll clean it up in this project, but something for me to just drill into my own skull in future assignments at least!

- MyParams components: When both are in play, it updates params for BOTH tables. So names MUST be different.#

- Sorting investment table by date DOES NOT WORK. While I believe I got the format of YYYY-MM-DD correctly, I think I've overlooked something as you can see from what I get from fetched data below. Also, I hadn't really thought about how I would sort date, so even if I didn't bork this I still wouldn't have given myself enough time to have it behave as intended! Will sadly leave it broken for this asignment _sad face_

- Modal Form - was going to use a modal form to handle investments (user can add name and money to robot of choice) but I haven't done amodal form in vanilla js let alone react and it was too late in the day to figure out how. GOnna try and just piggy back off selected robot (which also currently isn't implemented)

- Think I'm going to have to strip away the movement of robots across the map entirely! Will just have them scattered about in predefined locations. Idea was to fetch locations and robot ids from database to use with MyMap, then I'd use tailwind to apply coordinates (see css, would have been a percentage value for each axis). Gutted, but time is running out and fatigue is setting in _sad face_
  -Also probably not going to have images taken from database for the map icons and just define them statically. Tsk tsk!

- Regarding the input type number field. Apparently the webkit-inner-spin-button has limited browser support. Using text and limiting input and converting from string to number would likely be the way to go, but time.
  -Update: Doesn't work on firefox, my browser! Checked on Edge (eww) and the code I swiped from mdm still showed when mouse hover. WOuld take more time than I have to figure out, so leaving the css out. It's ugly, but whaddyagonnado?

- Intended to have Investor table be able to be collapsed into total invested for each investor and otehrwise more filtering options, but again, time. Also investors would have their own "profile" and would be matched as reference on database but.... time, Dr. Freeman.

- Button stylings Time. General "this looks rubbish" stylings - time.

- Links in Investor/Robots row left as is because styling borked when trying to change. Mind is melt. They do not work as intended. I was just going to have the whole rowfor robots select the robot like the portrait buttons do, but ah well. Now just function same as clicking headers (well not really as non-toggle).
  -HEADERS DO TOGGLE THOUGH!!!!

- Map markers don't show images. SOme do, not all. I can't even...

- Would have also used conditional rendering to hide form when no robot selected.

- Again, style left wanting. More responsiveness than usual for me, but will probably be rubbish on a mobile device. I had ideas! I had so many ideeeeeeaaaassssss!!!!!

- Form submission is a complete failure. No way I'm going to fathom this out now, sort of works occassionally but not completely. Project is a big fat failure. Probably should have done the onChange usestate, but mind is melt.

# 2026-01-16T00:00:00.000Z

========
List of things for me to keep track of:

ATLAS: https://media.wired.com/photos/661fea6a440f32c413c45c75/1:1/w_1017,h_1017,c_limit/New%20atlas.jpg

SOPHIA: https://images.bfmtv.com/XP4bHIBWgOgZ0ah3276Ar6CFeeA=/274x0:982x708/1248x0/images/-95847.jpg

ASIMO: https://static0.pocketlintimages.com/wordpress/wp-content/uploads/129907-apps-news-honda-s-latest-asimo-robot-can-now-run-5-6-mph-and-even-predict-your-behaviour-image1-o7b2wn9prx.png

AMECA: https://fortune.com/img-assets/wp-content/uploads/2023/07/GettyImages-1518943735-e1688981913791.jpg?w=1440&q=75

SPOT: https://cdn.prod.website-files.com/64b98cc3f6731123d122e841/66329cf464f46b59134d96d2_425A2862%20copy%20Large.jpeg

ROOMBA: https://sm.pcmag.com/pcmag_uk/review/i/irobot-roo/irobot-roomba-880_6kej.jpg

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
