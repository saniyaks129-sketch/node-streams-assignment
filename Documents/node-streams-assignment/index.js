const fs = require("fs");
const path = require("path");

const INPUT = path.join(__dirname, "sample-data.txt");
const OUTPUT = path.join(__dirname, "sample-copy.txt");

// ==========================================
// PART 1: Read whole file into memory
// ==========================================
function readWholeFile() {
  fs.readFile(INPUT, (err, data) => {
    if (err) {
      return console.error("Error reading file:", err.message);
    }
    // data is a Buffer; data.length gives the byte count
    console.log(`readFile: loaded ${data.length} bytes into memory at once`);
  });
}

// ==========================================
// PART 2: Flow file using streams
// ==========================================
function streamFile() {
  const readStream = fs.createReadStream(INPUT);
  const writeStream = fs.createWriteStream(OUTPUT);

  // Flow data from read stream to write stream in chunks
  readStream.pipe(writeStream);

  // Log message when write is finished
  writeStream.on("finish", () => {
    console.log(
      "stream: finished copying via 64KB chunks (peak memory stays flat)"
    );
  });

  readStream.on("error", (err) => console.error("Read error:", err.message));
  writeStream.on("error", (err) => console.error("Write error:", err.message));
}

// ==========================================
// PART 3: Explanation
// ==========================================
/*
 * PART 3 EXPLANATION:
 * The fs.readFile method loads the entire file into RAM all at once, meaning memory usage scales directly with the size of the file and can crash the server on large payloads.
 * In contrast, streams process data sequentially in small chunks (e.g., 64KB at a time) and release memory as each chunk is written.
 * This guarantees that peak memory consumption remains low and flat, regardless of how large the file is.
 */

// Run both functions
readWholeFile();
streamFile();