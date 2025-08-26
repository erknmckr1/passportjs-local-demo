# Passport.js Local Strategy + Session

Kullanıcı adı/şifre ile **Local Strategy** ve **session** akışını gösteren minimal Express örneği.

> Yazının detayları: _(Medium linkini buraya ekleyebilirsin.)_

## Teknolojiler

- Node.js, Express
- passport, passport-local
- express-session
- bcryptjs

## Proje Yapısı

npm install
npm run dev

# → Server running on http://localhost:3000

#### Register

- Method: **POST**
- URL: `http://localhost:3000/auth/register`
- Headers: `Content-Type: application/json`
- Body (raw / JSON):

```json
{
  "username": "erkan",
  "password": "123456",
  "displayName": "Erkan"
}
```

#### Login

- Method: **POST**
- URL:` http://localhost:3000/auth/login`
- Headers: `Content-Type: application/json`
- Body (raw / JSON):

```json
{
  "username": "erkan",
  "password": "123456"
}
```
#### Me (protected)
- Method: **GET**
- URL: ``http://localhost:3000/me``
- Body: --

#### Logout
- Method: **POST**
- URL: ``http://localhost:3000/auth/logout``
- Body:--