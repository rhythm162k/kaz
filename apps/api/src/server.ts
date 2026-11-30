import { createApp } from './app.ts';

const port = Number(process.env.PORT ?? 3002);
const host = process.env.HOST ?? '127.0.0.1';

createApp().listen(port, host, (error) => {
  if (error) throw error;
  console.log(`Kaz API listening on http://${host}:${port}`);
});
