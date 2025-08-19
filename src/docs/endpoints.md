# API Endpoints Documentation

## Users

### Retrieve User Profile
- **Endpoint:** `GET /api/users/{id}`
- **Description:** Retrieves the profile information of a user.
- **Request Parameters:**
  - `id` (integer, required): The user ID.
- **Responses:**
  - `200 OK`: Returns the user profile.
  - `404 Not Found`: User does not exist.

### Create New User
- **Endpoint:** `POST /api/users`
- **Description:** Creates a new user account.
- **Request Body:**
  - `username` (string, required)
  - `email` (string, required)
  - `password` (string, required)
- **Responses:**
  - `201 Created`: User created successfully.
  - `400 Bad Request`: Invalid input data.

## Posts

### List Posts
- **Endpoint:** `GET /api/posts`
- **Description:** Retrieves a list of posts with optional filters.
- **Responses:**
  - `200 OK`: Returns a list of posts.

### Create Post
- **Endpoint:** `POST /api/posts`
- **Description:** Creates a new post with content and media.
- **Request Body:**
  - `content` (string, required)
  - `media_url` (string, optional)
- **Responses:**
  - `201 Created`: Post created successfully.
  - `400 Bad Request`: Invalid input data.