const stream = new Blob(["test"]).stream().pipeThrough(new CompressionStream("gzip"));
console.log(stream);
