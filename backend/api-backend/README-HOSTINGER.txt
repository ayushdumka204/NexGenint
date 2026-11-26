NEXGEN PHP BACKEND - MYSQLI + PHP mail() (NO COMPOSER / NO SMTP)

1. Upload the contents of this folder into public_html/api-backend/.
2. Copy .env.example to .env in the same api-backend folder.
3. Fill DB_HOST, DB_NAME, DB_USER and DB_PASS using the values shown in Hostinger hPanel > Databases.
4. Set MAIL_FROM to an email address on your own domain that Hostinger permits as a sender. Set MAIL_TO to the inbox that should receive inquiries.
5. No SMTP mailbox password, PHPMailer files, Composer, or vendor folder are required.
6. Keep database.sql unchanged. If you already imported it, do not import it again.
7. Make sure uploads/ is writable by PHP. Uploaded files are stored under uploads/contact and uploads/resumes. Files are not attached to the notification email; their stored paths and original names are saved in the database and included in the notification text.

API endpoints:
POST /api-backend/api/contact.php
POST /api-backend/api/career.php

IMPORTANT ABOUT PHP mail():
- PHP mail() does not need an SMTP password, but it only works if the hosting provider has configured/enabled outbound PHP mail.
- A true return value means the server accepted the message for sending; it does not guarantee inbox delivery. Check spam and test delivery.
- If Hostinger disables/restricts PHP mail(), ask Hostinger support whether PHP mail() is enabled for this hosting plan. If not, use authenticated SMTP or a transactional email service.
- Use a sender address belonging to your domain. Do not use the visitor's email as From; it is used as Reply-To.

SECURITY:
- Do not commit .env to Git.
- Delete diagnostic test-*.php files after troubleshooting.
- Do not expose database credentials or error traces publicly.
- Keep HTTPS enabled and take regular database backups.

SQL:
The included database.sql is preserved from the previous backend ZIP without modifications.
