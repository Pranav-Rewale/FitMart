# FitMart

**A fitness marketplace and workout planner for everyone**

Portfolio project by **Pranav Rewale**

FitMart brings shopping and training into one app. A customer can compare home gym equipment, order supplements, find a nearby fitness centre, and plan a week of workouts. Store administrators can manage products, review orders, and track sales.

<p align="center">
  <img src="client/public/fitness-studio.svg" width="480" alt="Illustration of fitness equipment in a studio">
</p>

## What I changed

I adapted the [original FitMart project](https://github.com/parthbuilds-community/FitMart) with a focus on the first visit. I wanted someone arriving on the homepage to see what the store offers and how to start shopping.

- I paired the About section with a fitness studio illustration and arranged the text and artwork side by side on larger screens.
- I replaced repository promotions with links to shopping categories, training programs, and the About section.
- I carried the same artwork into the sign-in page and removed the previous deployment's site verification tag.

## Features

| Area | What you can do |
| --- | --- |
| Store | Browse equipment and nutrition products, manage a cart, pay through Razorpay, and review orders. |
| Training | Schedule workouts, explore exercises, and use the BMI and calorie calculators. |
| Local discovery | Find fitness centres and compare membership plans. |
| Support | Ask the Gemini fitness assistant a question or report an issue with a screenshot. |
| Administration | Manage inventory, review customers and orders, and view sales reports. |

## How it works

The [React client](client/) uses Vite, Tailwind CSS, and React Query. Firebase handles sign-in. The [Express API](server/) verifies Firebase tokens and uses Mongoose to read and write data in MongoDB.

One detail worth exploring is [how the cart reserves stock](server/routes/cart.js). Adding an item updates both the cart and the quantity reserved for that product. The [transaction guide](docs/TRANSACTION_SUPPORT.md) explains what happens when one of those writes fails.

## 🚀 Quick Start

Use Node.js 24, npm, a MongoDB database, and a Firebase project with email/password sign-in enabled. Run the commands below from the repository root.

### 1. Install dependencies

```sh
npm --prefix client ci
npm --prefix server ci
```

### 2. Configure the app

Copy [client/.env.example](client/.env.example) to `client/.env` and [server/.env.example](server/.env.example) to `server/.env`. Replace the placeholders with your own values. Keep both local files out of Git.

| File | Settings |
| --- | --- |
| `client/.env` | Set `VITE_API_URL=http://localhost:5000` and fill in the `VITE_FIREBASE_*` values from your Firebase web app. |
| `server/.env` | Set `MONGO_URI` with the database name in the connection string. If you set `MONGO_DB`, use the same name for the seed script. |
| `server/.env` | Set `FIREBASE_PROJECT_ID`, `FIREBASE_CLIENT_EMAIL`, and `FIREBASE_PRIVATE_KEY` from the same Firebase project. |

For checkout, use a Razorpay test key ID in both `VITE_RAZORPAY_KEY_ID` and `RAZORPAY_KEY_ID`. Keep `RAZORPAY_KEY_SECRET` on the server. The server template also lists settings for Gemini, ExerciseDB, Cloudinary, and email.

### 3. Start both services

In one terminal, start the API.

```sh
npm --prefix server run dev
```

In a second terminal, start the frontend.

```sh
npm --prefix client run dev
```

Open [FitMart on localhost](http://localhost:5173). The [products endpoint](http://localhost:5000/api/products?all=true) lets you check the catalogue independently.

### 4. Add sample products if needed

**Use a disposable development database.** The [product seed script](server/seed.js) deletes all existing products before inserting the sample catalogue.

```sh
npm --prefix server run seed
```

## Testing and deployment

Run the server tests and build the frontend from the repository root.

```sh
npm --prefix server test
npm --prefix client run build
```

- **API** — Set the service root to `server`, install with `npm ci`, and run `npm start`. Set `NODE_ENV=production` and point `ALLOWED_ORIGIN` and `APP_BASE_URL` to the deployed frontend origin.
- **Frontend** — Set the project root to `client`, set `VITE_API_URL` to the deployed API origin, run `npm run build`, and publish `dist`. The [Vercel configuration](client/vercel.json) handles client-side routes.
- **Authentication** — Add the frontend domain to Firebase Authentication's authorized domains. Verify sign-in, cart updates, and a test checkout before enabling live payments.

## Credits and license

This version builds on FitMart by Pranav Rewale.
