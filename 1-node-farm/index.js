// Node js is built in a way that all kinds of additional functionalities are stored in a module, thus we can import modules for the tasks which we want to do.
// Suppose we have to read data from a file system, then we can simply import the ‘fs’ module and call the functions from that module.

// This is how we will import the module.
const fs = require("fs");

// Blaocking, synchronous way
// We can use readFileSync to read the file in synchronous manner from the file system. It takes 2 parameters, path and the encoding option.
// The output from the same is stored in the textIn variable.
const textIn = fs.readFileSync("./txt/input.txt", "utf-8");

console.log(textIn);

const textOut = `This is what we know about avocodo: ${textIn}.\nCreated on ${Date.now()}`;

// This is how we write to a file. If the file is not created then this code will also create that file. It again taks 2 varaibel,but this time it is path and data which we want to write in that file.
fs.writeFileSync("./txt/output.txt", textOut);
console.log("File have been written sucessfuly!");

// non Blocking, asynchronous way

// In async way, we have. a 3rd parameter, which is the callback function.
// This is what wil, happen in the background now, the Node js will start reading file and also it will move on for the next code, and once this file is read, it will come back again here and then run the callback function.
// Also, it is very common in node js to have err first in the callback function, and then the data.

fs.readFile("./txt/start.txt", "utf-8", (err, data1) => {
  if (err) return console.log("Error! 💥");
  // We want to use the data form the first one in the callback function. The first output will give us a file name, and we want to read the data from that file name.
  fs.readFile(`./txt/${data1}.txt`, "utf-8", (err, data2) => {
    console.log(data2);

    fs.readFile("./txt/append.txt", "utf-8", (err, data3) => {
      console.log(data3);

      fs.writeFile("./txt/final.txt", `${data2} \n ${data3}`, (err) => {
        console.log("Your file has been written 😃");
      });
    });
  });
});
console.log("next line of code!");
