# Server starter (Express + MongoDB + JWT)

## Chalano
1. `npm install`
2. `.env.example` copy kore `.env` banan, MONGODB_URI ar JWT_SECRET din
3. `npm run dev`
4. Admin banate: age register, tarpor `npm run make-admin -- you@example.com`

## API
| Method | Route | Ke parbe |
|---|---|---|
| POST | /api/auth/register | sobai (name, email, password) |
| POST | /api/auth/login | sobai |
| POST | /api/auth/logout | sobai |
| GET | /api/auth/me | logged in |
| GET | /api/users | admin |

## Request kivabe jay
routes -> middleware (protect/authorize) -> controller -> service -> model

## Notun module (e.g. products)
`src/modules/products/` e 4 ta file: model, service, controller, routes. `users` folder dekhe korun,
tarpor `app.js` e `app.use("/api/products", productRoutes)`.

Populate er jonne model e reference rakhun:
```js
owner: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true }
// service: Product.find().populate("owner", "name email")
// controller: owner: req.user._id   (client er body theke neben na)
```
Update/Delete e check korben item ta oi user er kina (ba admin kina).
