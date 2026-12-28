# Athena House web

React (CRA) single-page site hosted on Azure Static Web Apps with an Azure Functions API (`api/`) for the contact form.

## Run locally

```bash
# 1. API (port 7071) – create api/local.settings.json first (it is git-ignored)
cd api && npm install && func start

# 2. Frontend (port 3000)
npm install && npm start
```

`api/local.settings.json`:

```json
{
  "IsEncrypted": false,
  "Values": {
    "FUNCTIONS_WORKER_RUNTIME": "node",
    "AzureWebJobsStorage": "",
    "COMM_SVC_PCS": "<Azure Communication Services connection string>",
    "EMAIL_SENDER": "<verified sender address>",
    "EMAIL_RECEIVER": "<inbox receiving contact messages>",
    "RECAPTCHA_SECRET_KEY": "<reCAPTCHA v2 secret>",
    "RECAPTCHA_HOSTNAME": "<optional: your production hostname>"
  },
  "Host": { "CORS": "*", "LocalHttpPort": 7071 }
}
```

In Azure set the same values as Static Web App application settings. Set `RECAPTCHA_HOSTNAME` in production so tokens issued for other sites are rejected.
Optionally override the public site key with `REACT_APP_RECAPTCHA_SITE_KEY`.

## Tests

```bash
npm test            # frontend
cd api && npm test  # API validation
```

## Security notes

- Security headers and the CSP live in `staticwebapp.config.json`. If you add a third-party script, image or frame host, extend the CSP there.
- The API validates and size-limits input server-side, escapes HTML and verifies reCAPTCHA before sending mail.
