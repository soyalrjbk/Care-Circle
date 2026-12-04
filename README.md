# Care Circle

Care Circle helps families coordinate care for a loved one with a serious illness. Everyone in the circle sees the same shared task list, upcoming appointments and recent updates, and can look up hospice and other care services near them.

**Live demo:** https://mycarecircle.onrender.com

<img width="1173" height="710" alt="Screenshot 2026-12-02 at 3 02 06 PM" src="https://github.com/user-attachments/assets/782e5d5c-c638-4ed6-8785-8179c53f0205" />

<img width="1316" height="827" alt="Screenshot 2026-12-02 at 3 36 30 PM" src="https://github.com/user-attachments/assets/539fb0dd-0a90-4249-9af9-0d6bf8898cbd" />

<img width="1502" height="851" alt="Screenshot 2026-12-02 at 3 37 48 PM" src="https://github.com/user-attachments/assets/87cd8d19-a298-40f7-a28e-ac35ff6a1769" />

<img width="1505" height="848" alt="Screenshot 2026-12-02 at 3 38 14 PM" src="https://github.com/user-attachments/assets/fac112a9-2144-4a75-893e-6820fa77bb70" />

<img width="1503" height="854" alt="Screenshot 2026-12-02 at 3 38 38 PM" src="https://github.com/user-attachments/assets/21901652-fa4c-4ad3-a033-bb0dda2e1c8c" />

<img width="1500" height="851" alt="Screenshot 2026-12-02 at 3 39 09 PM" src="https://github.com/user-attachments/assets/a5c7bd22-7c69-4e76-9ff3-706036af327d" />

## How It's Made

**Tech used:**

![Node.js](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)
![Express](https://img.shields.io/badge/Express-000000?style=for-the-badge&logo=express&logoColor=white)
![MongoDB](https://img.shields.io/badge/MongoDB-47A248?style=for-the-badge&logo=mongodb&logoColor=white)
![Mongoose](https://img.shields.io/badge/Mongoose-880000?style=for-the-badge&logo=mongoose&logoColor=white)
![Passport](https://img.shields.io/badge/Passport-34E27A?style=for-the-badge&logo=passport&logoColor=white)
![EJS](https://img.shields.io/badge/EJS-B4CA65?style=for-the-badge&logo=ejs&logoColor=black)
![Bootstrap](https://img.shields.io/badge/Bootstrap-7952B3?style=for-the-badge&logo=bootstrap&logoColor=white)
![AdminLTE](https://img.shields.io/badge/AdminLTE-3C8DBC?style=for-the-badge&logoColor=white)
![Google Maps](https://img.shields.io/badge/Google%20Maps%20API-4285F4?style=for-the-badge&logo=googlemaps&logoColor=white)
![Render](https://img.shields.io/badge/Render-46E3B7?style=for-the-badge&logo=render&logoColor=black)

Care Circle is a server-rendered Node/Express app using EJS views on top of an AdminLTE (Bootstrap) dashboard layout. Authentication is handled with Passport's local strategy, starting from Brad Traversy's node-passport-login boilerplate, and data is stored in MongoDB through Mongoose.

The app centers on two data models:

- **Circle**: the loved one, the care coordinator and the circle members. A Circle is created automatically when a new user registers, and the coordinator can add members to it.
- **Task**: title, due date, completion status, who completed it and when, and the circle it belongs to. Appointments are simply tasks with a due date.

Tasks are filtered by circle rather than by user, so each family only sees its own care plan. The dashboard pulls everything from the Task model: a live count of open tasks, the tasks due today, the next upcoming task, and a "Recent Updates" feed of the five most recently completed tasks. Tasks can be created, edited, marked complete and deleted, using method-override for the PUT and DELETE routes.

The **Resources** page uses the Google Maps Embed API: pick a service type (hospice, nursing home, therapy center, support group, adult day care), enter a zip code, and the map shows nearby options. The API key is restricted to the app's own domains.

## Features

- Sign up / log in with Passport local authentication
- Automatic care circle creation on registration
- Add family members and caregivers to a circle
- Care Team page showing everyone in the circle
- User profile images and a custom Care Circle logo
- Shared task list: create, edit, complete and delete tasks
- Dashboard with open-task count, tasks due today, next upcoming task and recent completions
- Resources map for finding care services by zip code

## Running Locally

1. Clone the repo and install dependencies:

   ```bash
   git clone https://github.com/soyalrjbk/Care-Circle.git
   cd Care-Circle
   npm install
   ```

2. Add your environment variables (MongoDB connection string, session secret and Google Maps API key).
3. Start the server:

   ```bash
   npm start
   ```

## Optimizations

- Filtering tasks by circle instead of by user keeps every family's data separate and makes shared views (dashboard, recent updates) possible with a single query.
- Treating appointments as tasks with a due date avoided a second model and kept the dashboard, upcoming list and calendar reading from one source.

**Planned:**

- Assign tasks to specific circle members
- Full calendar view (FullCalendar)
- Fully mobile-responsive layout

## Lessons Learned

Building Care Circle taught me how to design data models around how people actually use an app. My first version tied tasks to individual users, but a care plan belongs to the whole family, so I restructured around a shared Circle. I also learned to build one feature at a time, model, then route and controller, then view, which made debugging much easier. Working from a boilerplate showed me how to read and extend someone else's code instead of starting from scratch.

## Credits

- Authentication boilerplate: [Node Passport Login](https://github.com/bradtraversy/node_passport_login) by Brad Traversy
- Dashboard UI: [AdminLTE](https://adminlte.io) by ColorlibHQ
