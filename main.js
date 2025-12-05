const fs = require('fs');
const path = require('path');
const EventEmitter = require('events');
const os = require('os');
const filePath = path.resolve('main.js');

//1. Write a function that logs the current file path and directory
//• Output Example:{File:“/home/user/project/index.js”, Dir:“/home/user/project”}
getFileInfo();
function getFileInfo() { 
    //First method
    console.log({ File: __filename, Dir: __dirname });

    //second method
    console.log({ File: filePath, Dir: path.dirname(filePath) });
}
//----------------------------------------------------------------
//2. Write a function that takes a file path and returns its file name. (0.5 Grade)
// • Input Example: /user/files/report.pdf
// • Output Example:"report.pdf"
getFileName(filePath);

function getFileName(filePath) {
    console.log(path.basename(filePath));
} 
//----------------------------------------------------------------
// 3. Write a function that builds a path from an object (0.5 Grade)
// • Input Example: { dir: "/folder", name: "app", ext: ".js"}
// • Output Example: “/folder/app.js”

buildPath("/folder", "app", ".js");
function buildPath(dir, name, ext) {
    const fullPath = path.format({ dir, name, ext });
    console.log({ fullPath });
}

//----------------------------------------------------------------
// 4. Write a function that returns the file extension from a given file path. (0.5 Grade)
// • Input Example: /docs/readme.md"
// • Output Example: “.md”
getFileExtension("/docs/readme.md");

function getFileExtension(filePath) {
    const fileExt = path.extname(filePath);
    console.log({ fileExt });
}
//----------------------------------------------------------------
// 5. Write a function that parses a given path and returns its name and ext. (0.5 Grade)
// • Input Example: /home/app/main.js
// • Output Example: { Name: “main”, Ext: “.js” }
parseFile();
function parseFile() {
    const paredFile = path.parse('/home/app/main.js');
    console.log({ Nmae : paredFile.name, Ext : paredFile.ext });
}
//----------------------------------------------------------------
// 6. Write a function that checks whether a given path is absolute. (0.5 Grade)
// • Input Example: /home/user/file.txt
// • Output Example: true
checkIsAbsolute()
function checkIsAbsolute() {
   console.log(path.isAbsolute('/home/user/file.txt')) 
}
//----------------------------------------------------------------
// 7. Write a function that joins multiple segments (0.5 Grade)
// • Input:"src","components", "App.js"
// • Output Example: src/components/App.js
joinFiles();
function joinFiles() {
    const joined = path.join('src', 'components', 'App.js');
    console.log({ joined });
}
//----------------------------------------------------------------
// 8. Write a function that resolves a relative path to an absolute one. (0.5 Grade)
// • Input Example: ./index.js
// • Output Example: /home/user/project/src/index.js
resolvePathToAbsolute();
function resolvePathToAbsolute() {
    const resolvedPath = path.resolve('./index.js');
    console.log({ resolvedPath });
}
//----------------------------------------------------------------
// 9. Write a function that joins two paths. (0.5 Grade)
// • Input Example: /folder1, folder2/file.txt
// • Output Example: /folder1/folder2/file.txt
joinTwoPaths("/folder1", "folder2/file.txt");
function joinTwoPaths(firstFolder, secFolder) {
    console.log(path.join(firstFolder, secFolder));
}
//----------------------------------------------------------------
// 10. Write a function that deletes a file asynchronously. (0.5 Grade)
// • Input Example: /path/to/file.txt
// • Output Example: The file.txt is deleted.
delFile('file.txt');
function delFile(file){
  fs.unlink(file, (error) => {
    error ? console.log("An Error Occured") : console.log(`The ${path.basename(file)} is deleted`)
  });
}
//----------------------------------------------------------------
// 11. Write a function that creates a folder synchronously. (1 Grade)
// • Output Example: “Success”
const newFolder = path.join(__dirname, "newFolder");
createFolderSync(newFolder);

function createFolderSync(newFolder){
    if (fs.existsSync(newFolder)) {
        console.log('Folder already exists');
        return;
    }

   fs.mkdirSync(newFolder, { recursive: false});

   console.log('“Success”')
   
}
//----------------------------------------------------------------
// 12. Create an event emitter that listens for a "start" event and logs a welcome message. (0.5 Grade)
// • Output Example: Welcome event triggered!
const startEvent = new EventEmitter();
startEvent.on("start", () => {
    console.log('Welcome event triggered!')
});

startEvent.emit("start");
//----------------------------------------------------------------
// 13. Emit a custom "login" event with a username parameter. (0.5 Grade)
// • Input Example:"Ahmed"
// • Output Example: “User logged in: Ahmed”
const userLogin = new EventEmitter();
userLogin.on('login', (username) => {
    console.log(`User logged in: ${username}`);
});
userLogin.emit("login", "Ahmed");
//----------------------------------------------------------------
// 14. Read a file synchronously and log its contents. (1 Grade)
// • Input Example:"./notes.txt"
// • Output Example: the file content => “This is a note.”
const fileToReadPath = path.resolve('./notes.txt');
const fileContent = fs.readFileSync(fileToReadPath, "utf-8");
console.log("The file content =>", fileContent);
//----------------------------------------------------------------
// 15. Write asynchronously to a file. (1 Grade)
// • Input: path:"./async.txt", content:"Async save"
const fileToWrite = path.resolve("./async.txt");
fs.writeFile(fileToWrite, "Async save", "utf-8", (error) => {
    error ? console.log('An Error occured') : console.log('File Created')
});
//----------------------------------------------------------------
// 16. Check if a directory exists. (0.5 Grade)
// • Input Example: "./notes.txt"
// • Output Example: true

const fileState = fs.statSync(path.resolve("./notes"))
console.log(fileState.isDirectory());
//----------------------------------------------------------------
// 17. Write a function that returns the OS platform and CPU architecture. (0.5 Grade)
// • Output Example: {Platform: “win32”, Arch: “x64”}

getOsPlatformArch();
function getOsPlatformArch() {
    console.log({
        Platform: os.platform(),
        Arch: os.arch()
    })
}