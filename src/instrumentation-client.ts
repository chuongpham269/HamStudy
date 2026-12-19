// Runs in the browser before the app becomes interactive.
import { withSessionRefresh } from "@/lib/session-fetch";

window.fetch = withSessionRefresh(window.fetch.bind(window), window.location.origin);
