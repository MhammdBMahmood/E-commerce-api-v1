# E-commerce API v1

A RESTful API for an E-commerce backend built with **Node.js**, **Express**, and **MongoDB (Mongoose)**. It follows a clean MVC-style architecture with dedicated request validation layers and centralized error handling.

## ✨ Features

- **Brands Management:** Full CRUD operations for managing product brands.
- **Categories & SubCategories:** Organize products with categories and nested/linked subcategories.
- **Request Validation:** Dedicated validation rules under `utils/validator/` handled by `middlewares/validatorMiddlware.js`.
- **Centralized Error Handling:** Custom `ApiError` utility class integrated with a global error handling middleware (`middlewares/errorMiddlware.js`).
- **Modular Architecture:** Clear separation of concerns across `config/`, `models/`, `controllers/`, `routes/`, `middlewares/`, and `utils/`.

## 📁 Project Structure

```text
E-commerce-api-v1-main/
├── config/
│   └── db.js                       # MongoDB connection setup
├── controllers/
│   ├── brandsController.js         # Brand CRUD logic
│   ├── categoryController.js       # Category CRUD logic
│   └── subCategryController.js     # SubCategory CRUD logic
├── middlewares/
│   ├── errorMiddlware.js           # Global error handling middleware
│   └── validatorMiddlware.js       # Request validation result handler
├── models/
│   ├── brandsModel.js              # Brand Mongoose schema
│   ├── categoryModel.js            # Category Mongoose schema
│   └── subCategoryModel.js         # SubCategory Mongoose schema
├── routes/
│   ├── brandsRoutes.js             # Brand endpoints
│   ├── categoriesRoutes.js         # Category endpoints
│   └── subCategoryRoutes.js        # SubCategory endpoints
├── utils/
│   ├── apiError.js                 # Custom operational error class
│   └── validator/
│       ├── brandsValidator.js      # Brand validation rules
│       ├── categoryValidator.js    # Category validation rules
│       └── subCategoryValidator.js # SubCategory validation rules
├── .gitignore
├── package.json
├── package-lock.json
└── server.js                       # Application entry point
```

## 🛠️ Tech Stack

- **Runtime:** Node.js
- **Framework:** Express.js
- **Database:** MongoDB with Mongoose ODM
- **Validation:** Express Validator (or custom validator middleware)


## 📌 API Endpoints

Base URL: `/api/v1`

| Resource | Endpoint | Description |
| :--- | :--- | :--- |
| **Categories** | `/api/v1/categories` | Create, read, update, and delete categories |
| **SubCategories** | `/api/v1/subcategories` | Create, read, update, and delete subcategories |
| **Brands** | `/api/v1/brands` | Create, read, update, and delete brands |

### Standard Methods
- `GET /api/v1/<resource>` — Get all items
- `GET /api/v1/<resource>/:id` — Get a single item by ID
- `POST /api/v1/<resource>` — Create a new item
- `PUT /api/v1/<resource>/:id` — Update an existing item
- `DELETE /api/v1/<resource>/:id` — Delete an item

