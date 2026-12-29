const express = require("express");

const app = express();


// Home Route
app.get("/",(request,response)=>{
    response.send(`
        <div>
            <a href="/">home</a> |
            <a href="/about">about</a> |
            <a href="/contact">contact</a>
        </div>
        <h1>Home Page</h1>
        <p>Hello Everyone,Welcome to JS.This our First Code.</p>
        <footer> Created by Me. </footer>
        `);
});

app.get("/about",(request,response)=>{
    response.send(`
        <div>
            <a href="/">home</a> |
            <a href="/about">about</a> |
            <a href="/contact">contact</a>
        </div>
        <h1>About Page</h1>
        <p>This is Node JS Lecture.</p>
        `);
});

app.get("/contact",(request,response)=>{
    response.send(`
        <div>
            <a href="/">home</a> |
            <a href="/about">about</a> |
            <a href="/contact">contact</a>
        </div>
        <h1>Contact Page</h1>
        <img src='https://images.unsplash.com/photo-1508739773434-c26b3d09e071?fm=jpg&q=60&w=3000&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D' width="400px"/>
        `);
});

app.listen(3000);

// 1. /    >
// 2. /textinfo   : > firstname,lastname,email,age,gender.
// 3. /profile    : > username , profile photo , biodata.
// 4. /work       : > portfolio,eccommerce,.....
// 5. /logout     : > button > logout
