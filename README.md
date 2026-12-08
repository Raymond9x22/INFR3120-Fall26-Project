# FoundIt - Campus Lost and Found Board

INFR 3120 Fall 2026 Group Project - Part 2 (Final Release) - Group 10

**Team members:**
- Raymond (Man Hin) Wong
- Temesgen Teklebrhan
- Jerin Muthalakuzhiyil

**Live site:** https://foundit-tg5r.onrender.com/

## About
FoundIt is an online Lost & Found board for our campus. Anyone who lost or found an item (keys, phone, student card, backpack...) can see all the reported items in a table on the home page. Users who make an account and log in can report new items, edit them and delete them.

## Features

### Part 1 (First Release)
- Landing page with our site name and our own team logo
- "Report an Item" hero button that opens a form and saves the item to MongoDB
- Table on the landing page that lists all reported items

### Part 2 (Final Release)
- **Register and Login:** users can make an account and log in. Accounts are saved in MongoDB Atlas, and passwords are hashed with bcrypt (we never save the real password).
- **Logout**
- **Navbar that changes with login:** when you are logged out it only shows Login. When you are logged in it says "Hi, username" and only shows Logout.
- **Edit and Delete items:** each item in the table has Edit and Delete buttons, but only logged-in users can see and use them.
- **Protected pages:** the Report, Edit and Delete routes use our `requireAuth` middleware. If you are not logged in, you are sent to the login page.

## Pages
| Page | URL | Login needed? |
|---|---|---|
| Home (list of items) | `/` | No |
| Login | `/login` | No |
| Register | `/register` | No |
| Logout | `/logout` | Yes |
| Report an Item | `/report` | Yes |
| Edit an Item | `/items/edit/:id` | Yes |
| Delete an Item | `/items/delete/:id` (button) | Yes |

## Who did what
| Member | Part 1 | Part 2 |
|---|---|---|
| Teme | Express project setup (server.js, config folder), MongoDB Atlas connection with mongoose and dotenv, Item model, Report form and GET/POST report routes | User model, Passport local login with bcrypt and express-session (config/passport.js), requireAuth middleware, login/register/logout routes (routes/auth.js), login and register pages, protected the Report page |
| Jerin | Landing page layout (views/index.ejs), index route with Item.find(), Render deployment | Edit and Delete routes (routes/items.js) protected with requireAuth, Edit page (views/edit.ejs), Edit/Delete buttons on the home page that only show for logged-in users |
| Raymond | GitHub repo and collaborators, team logo, header and footer partials, date fix, project plan document, README | Navbar that shows Login or "Hi, username" + Logout depending on login (views/partials/header.ejs), README |

## How to run it
1. `git clone` this repo and `cd` into the folder
2. Run `npm install`
3. Make a file called `.env` next to `package.json` with:
   ```
   MONGO_URI=your-mongodb-atlas-connection-string
   SESSION_SECRET=any-long-random-text
   ```
4. Run `npm start` and open http://localhost:3000

The `.env` file is in `.gitignore`, so our database password and session secret are never pushed to GitHub.

## Built with
Node.js, Express, EJS, Bootstrap 5, Font Awesome, MongoDB Atlas, Mongoose, dotenv, Passport (passport-local), bcryptjs, express-session, Render

## Sources
- Lecture code from INFR3120 (CRUD Part 1: Mongoose connection, model and routes; Express Generator setup)
- Bootstrap 5 and Font Awesome, loaded from CDN (getbootstrap.com, fontawesome.com)
- Mongoose docs for schema validation (required, enum, default): https://mongoosejs.com/docs/validation.html
- AI use: Fixing errors.
