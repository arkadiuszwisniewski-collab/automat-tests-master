import fs from "fs";
import path from "path";
import { parse } from "csv-parse/sync";

export function loadCsvAsObject(filePath: string): Record<string, string> {
  const csvContent = fs.readFileSync(filePath, "utf-8");
  const records = parse(csvContent, { columns: true, skip_empty_lines: true });

  const result: Record<string, string> = {};
  for (const row of records) {
    result[row.field] = row.value;
  }
  return result;
}

export function loadTestData(visa: boolean, destination?: string) {
  const baseDir = path.join(__dirname, "../data");
  let shared: Record<string, string> = {};
  let baseDirDestination: string = "";
  if(visa){
    shared = loadCsvAsObject(path.join(baseDir, "sharedVisaData.csv"));
    baseDirDestination = path.join(baseDir, "visaDestinations");
} else{
    shared = loadCsvAsObject(path.join(baseDir, "sharedVignetteData.csv"));
    baseDirDestination = path.join(baseDir, "vignetteDestinations");
}

  
  const destinationFile = path.join(baseDirDestination, `${destination}.csv`);
  const destinationData = fs.existsSync(destinationFile)
   ? loadCsvAsObject(destinationFile)
   : {};

  return { ...shared, ...destinationData };
}