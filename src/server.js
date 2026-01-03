import app, { connectDB } from './app.js';
import config from './config/index.js';

const start = async () => {
  await connectDB();
  app.listen(config.port, () => {
    console.log(`Server listening on http://localhost:${config.port}`);
  });
};

start().catch((err) => {
  console.error('Failed to start', err);
  process.exit(1);
});
