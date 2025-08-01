//You have to write a Node.js program to cleat clutter inside of a directory and organize the contents of that directory into different folders

// for example, these files become:

//1.name.jpg
// 2.name.png
// 3.this.pdf
// 4.harry.zip
// 5.Rohan.zip
// 6.cat.jpg
// 7.harry.pdf

//this:
//jpg/name.jpg, jpg/cat.jpg
//png/name.png
//pdf/this.pdf, pdf/harry.pdf
//zip/harry.zip, zip/Rohan.zip

import fs from "fs/promises";
import fsn from "fs";
import path from "path";
// console.log(fs)
// console.log(path)

fs.writeFile("name.jpg", "utf-8", () => {
  console.log("created jpg1");
});

fs.writeFile("cat.jpg", "utf-8", () => {
  console.log("created jpg2");
});

fs.writeFile("name.png", "utf-8", () => {
  console.log("created png1");
});

fs.writeFile("this.pdf", "utf-8", () => {
  console.log("created pdf1");
});

fs.writeFile("amit.pdf", "utf-8", () => {
  console.log("created pdf2");
});

fs.writeFile("harry.zip", "utf-8", () => {
  console.log("created zip1");
});

fs.writeFile("Rohan.zip", "utf-8", () => {
  console.log("created zip2");
});
// require("fs").mkdirSync("PDF", { recursive: true }) ||
//   require("fs").writeFileSync("PDF/this.pdf","hero");

const basepath =
  "E:\\visual studio progam\\web development\\node JS exercise15";
let files = await fs.readdir(basepath);

for (const item of files) {
  let ext = item.split(".")[item.split(".").length - 1];
  if (ext != "js" && ext != "json" && item.split(".").length > 1) {

    if (fsn.existsSync(path.join(basepath, ext))) {
      fs.rename(path.join(basepath, item), path.join(basepath, ext, item));
    } 
    else {
      fs.mkdir(ext);
    }
    console.log(item);
  }
}
