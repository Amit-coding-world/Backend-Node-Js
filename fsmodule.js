const fs= require('fs');

// fs.readFile('file.txt','utf8',(err,data)=>{
//     console.log(err,data);
// })


//file ka only data read karaiga 

// const a= fs.readFileSync('file.txt')
// console.log(a.toString())


// file create with data enter

// fs.writeFile('file2.txt',"hello it me amit",()=>{
//     console.log("Written to the file sucessfully")
// })

//replace  the data in the files

b=fs.writeFileSync('file2.txt',"hello dear")
console.log(b)

fs.appendFile("file2.txt","harry is a robo",(e,d)=>{
    console.log(d)
})


console.log("Finished reading files");
