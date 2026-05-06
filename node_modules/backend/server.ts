import express from "express";
import cors from "cors";
import multer from "multer";
import csvToJson from "convert-csv-to-json";

const app = express();
const port = process.env.PORT ?? 3000;

const storage = multer.memoryStorage();
const upload = multer({ storage: storage });

app.use(cors());

app.listen(port, () => {
  console.log(`Server is running at http://localhost:${port}`);
});

let usersData: Array<Record<string, string>> = [];

app.post("/api/files", upload.single("file"), async (req, res) => {
  const { file } = req;

  if (!file)
    return res.status(500).json({ data: [], message: "file is required" });

  if (file.mimetype != "text/csv")
    return res
      .status(500)
      .json({ data: [], message: "El archivo debe ser un csv" });

  let json: Array<Record<string, string>> = [];

  try {
    const rawCsv = Buffer.from(file.buffer).toString("utf-8");
    console.log("rawCsv   " + rawCsv);

    json = csvToJson.fieldDelimiter(",").csvStringToJson(rawCsv);
  } catch (err) {
    console.log(err);
    return res.status(500).json({ data: [], message: "Error parsing file" });
  }

  usersData = json;

  return res
    .status(200)
    .json({ data: json, message: "El archivo se cargo correctamente" });
});

app.get("/api/users", async (req, res) => {
  const { q } = req.query;

  if (!q)
    return res.status(500).json({ message: "No hay parametro de busqueda" });

  const search = q.toString().toLowerCase();

  const filterData = usersData.filter((row) => {
    return Object.values(row).some((value) =>
      value.toLowerCase().includes(search),
    );
  });

  return res.status(200).json({ data: filterData });
});
