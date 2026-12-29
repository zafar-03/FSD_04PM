// step : 1
const http = require("http");

// step : 2
const server =  http.createServer((request,response)=>{
    // step : 3
    // response.writeHead(200,{"content-type" : "application/json"});

    // response.end(
    //     JSON.stringify(
    //         { msg : "This is Our First Code using Node JS." }
    //     )
    // );


    response.writeHead(200,{"content-type" : "text/html"});

    response.end("Hello Everyone");
});

// step : 4 
server.listen(3000);