import express from "express";
import type { Express, Request, Response } from "express";
import z from "zod";
import qrcode from "qrcode";
const app: Express = express();
import cors from "cors";
//ENUM
app.use(cors());
app.use(express());
//ZOD VALIDATION
const urlSchema = z.string().refine((x) => x.split(" ").length < 20);
const PORT: number = 3000;

app.get("/generate", (req: Request, res: Response) => {
  const data: any = req.query.name;
  console.log(data);
  const value = urlSchema.safeParse(data);
  if (!value.success) {
    return res.status(403).json({
      message: "length is too long",
    });
  }
  qrcode.toDataURL(data, (err, url) => {
    if (err) {
      res.status(411).json({
        message: "qr not generated",
      });
    } else {
      res.json({
        URL: url,
        message: "Qrcode generated successfully",
      });
    }
  });
});

app.listen(PORT, () => {
  console.log("server start on port 3000");
});
