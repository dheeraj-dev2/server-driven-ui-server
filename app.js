import express from "express";
import fs from "fs";
import path from "path";

const app = express();
app.use(express.json());

app.get("/screens/:id", (req, res) => {
  console.log("got it");
  const file = path.join("screens", `${req.params.id}.json`);
  if (!fs.existsSync(file)) return res.status(404).send("Not found");
  res.send(fs.readFileSync(file));
});

app.post("/screens/upload", (req, res) => {
  const { screenId, content } = req.body;
  fs.writeFileSync(
    `screens/${screenId}.json`,
    JSON.stringify(content, null, 2)
  );
  res.send({ success: true });
});

app.listen(3000, () => console.log("Local STAC dev server running on 3000"));
