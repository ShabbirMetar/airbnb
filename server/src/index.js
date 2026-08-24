import app from "./app.js";

const port = process.env.PORT || 3001;

if (!process.env.VERCEL) {
  app.listen(port, () => console.log(`Listing API listening on http://localhost:${port}`));
}

export default app;
