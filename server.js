const express = require("express");
const cors = require("cors");

const app = express();


app.use(cors());
app.use(express.json());


const notesRoutes = require("./routes/notesRoutes");
app.use("/notes", notesRoutes);


app.get("/", (req, res) => {
  res.send("Notes API is running...");
});


const PORT = 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});