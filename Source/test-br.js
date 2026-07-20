try {
  new CompressionStream("br");
  console.log("br supported");
} catch(e) {
  console.log("br not supported: " + e.message);
}
