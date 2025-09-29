# Simple URL Shortener Service

This project allows users to create short and easy shareable links that redirect to longer URLs. Ideal for social media, marketing campaigns, or any scenario where a clean, manageable link is preferred.

## Features

- Generate a short URL for any long URL
- Redirects seamlessly to the original URL
- Analytics and tracking

## Technologies Used

- **Backend:** Node.js with Express.js  
- **Database:** MongoDB

## Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm
- MongoDB

### Installation

1. Clone the repository:

```bash
git clone https://github.com/Afolabi8120/url-shortener.git
cd url-shortener
```

2. Install dependencies:

```bash
npm install
```

3. Configure environment variables:

Create a `.env` file in the root directory and add your configuration:

```env
PORT = 5000
MONGODB_URI = 'mongodb://localhost:27017/url_shortner'
FRONTEND_URL = 'localhost:5000'
```

4. Run the application:

```bash
npm start
# or
yarn start
```

---

## Usage

### Creating a Short URL

Send a POST request to `localhost:5000/api/create-url` with the JSON payload:

```json
{
  "originalUrl": "https://google.com"
}
```

### Accessing a Short URL

Navigate to `http://localhost:3000/{code}` in your browser. The service will redirect you to the original URL.

### API Endpoints

| Method | Endpoint           | Description                       |
|---------|---------------------|-----------------------------------|
| POST    | `/api/create-url`      | This will create a new short URL          |
| GET     | `/api/{shortCode}`      | This will redirect to the original URL    |
| GET     | `/api/stats/{shortCode}` | This will allows you to view the numbers of clicks |

