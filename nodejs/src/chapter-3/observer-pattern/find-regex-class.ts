import { EventEmitter } from "events";
import { readFile } from "fs";

class FindRegex extends EventEmitter {
  private readonly regex: RegExp;
  private files: string[];

  constructor(regex: RegExp) {
    super();
    this.regex = regex;
    this.files = [];
  }

  addFile(file: string) {
    this.files.push(file);
    return this;
  }

  find() {
    for (const file of this.files) {
      readFile(file, "utf8", (err, content) => {
        if (err) {
          return this.emit("error", err);
        }

        this.emit("fileread", file);

        const match = content.match(this.regex);
        if (match) {
          match.forEach((elem) => this.emit("found", file, elem));
        }
      });
    }
    return this;
  }
}

const findRegex = new FindRegex(/hello \w+/g);
findRegex
  .addFile("fileA.txt")
  .addFile("fileB.txt")
  .find()
  .on("found", (file: string, match: string) =>
    console.log(`Matched "${match}" in file ${file}`),
  )
  .on("error", (err) => {
    console.error(err);
  });
