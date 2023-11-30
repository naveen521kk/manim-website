const Fuse = require("fuse.js");
const fs = require("fs");
const path = require("path");

const CONTENT_DIR = path.join(__dirname, "..", "content");

const files = fs.readdirSync(CONTENT_DIR);

let documents = [];
files.forEach(file => {
    if (!file.endsWith(".json")) {
        return;
    }
    try {
        const f = fs.readFileSync(path.join(CONTENT_DIR, file));
        const json = JSON.parse(f);
        documents.push(
            {
                name: json.info.name,
                license: json.info.license,
                summary: json.info.summary,
                keywords: json.info.keywords,
                classifiers: json.info.classifiers,
                author: json.info.author,
            }
        );
    } catch (e) {
        console.log(`Error reading file ${file}`);
    }
});

const options = [
    "name",
    "license",
    "summary",
    "keywords",
    "classifiers",
    "author"
];

const index = Fuse.createIndex(options, documents);

const INDEX_FILE = path.join(__dirname, "..", "public", "search-index.json");
fs.writeFileSync(INDEX_FILE, JSON.stringify(
    {
        index: index.toJSON(),
        documents: documents,
        options: {
            keys: options
        }
    }
));
