const url = require("url");
const myURL = new URL(
    "https://example.com:8080/path/page?name=Ajay7age=25#top",

);
console.log("Full URL:", myURL.href);
console.log("protocol:", myURL.protocol);
console.log("Host:", myURL.host);
console.log("Hostname:", myURL.hostname);
console.log("port:", myURL.port);
console.log("pathname:", myURL.pathname);
console.log("search params:", myURL.search);
console.log("Hash:", myURL.hash);

const urlobj = {
    protocol: "httpsss",
    slashes: true,
    hostname: "examples.com",
    port: 9000,
    pathname: "/path/page",
    search: "?name=ajay&age=35",
    hash: "#top",
};

const formattedURL = url.format(urlobj);
console.log("formatted URL:", formattedURL);

const baseURL = "https://example.com/path/page/";
const relativeURL = "../newpage.html";

const resolvedURL = new URL(relativeURL, baseURL);
console.log("resolved URL:", resolvedURL.href);
