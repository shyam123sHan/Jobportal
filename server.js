const express = require("express");
const cors = require("cors");
const app = express();
const jobsRouter = require("./routes/jobs");

app.use(cors());
app.use(express.json());

app.use("/api/jobs", jobsRouter);

const PORT = 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT} ✅`));

