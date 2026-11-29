import app, { port } from "./app";
import { initDB } from "./config/db";

const main = () => {
  // initital database
  initDB();

  //listen
  app.listen(port, () => {
    console.log(`Example app listening on port ${port}`);
  });
};
main();
