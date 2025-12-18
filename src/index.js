
const fs = require("fs");
const path = require("path");
const pdf = require("pdf-parse");

const extract = require("./extractor");
const validate = require("./validator");
const route = require("./router");

async function readFile(filePath) {
  if (filePath.endsWith(".pdf")) {
    const data = await pdf(fs.readFileSync(filePath));
    return data.text;
  }
  return fs.readFileSync(filePath, "utf-8");
}

(async () => {
  const inputDir = "input";
  const outputDir = "output";

  for (const file of fs.readdirSync(inputDir)) {
    const fullPath = path.join(inputDir, file);
    const text = await readFile(fullPath);

    const extracted = extract(text);
    const missing = validate(extracted);
    const decision = route(extracted, missing);

    const result = {
      sourceFile: file,
      extractedFields: extracted,
      missingFields: missing,
      recommendedRoute: decision.route,
      reasoning: decision.reason
    };

    fs.writeFileSync(
      path.join(outputDir, file + ".json"),
      JSON.stringify(result, null, 2)
    );

    console.log(`Processed ${file}`);
  }
})();
