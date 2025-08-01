
const http=require('http');

const port=process.env.PORT || 3000;

const server=http.createServer((req,res)=>{
    console.log(req.url)
    res.statusCode=200;
    res.setHeader('Content-Type','text/html')
    res.end('<h1>This is CodeWithHarry</h1><p>hey this is way to rock the world!</p>');
})

server.listen(port,()=>{
    console.log(`Server is listening on port ${port}`)
})





//req-request and res-response

// Informational responses (100 – 199)
// Successful responses (200 – 299)
// Redirection messages (300 – 399)
// Client error responses (400 – 499)
// Server error responses (500 – 599)


