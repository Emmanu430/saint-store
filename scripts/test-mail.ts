import "dotenv/config";
import { transporter } from "../lib/mailer";

transporter
    .verify()
    .then(() => console.log("SMTP OK"))
    .catch((e) => console.error("SMTP FAIL:", e.code, e.message));