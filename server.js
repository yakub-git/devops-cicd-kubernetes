const http = require("http");

const PORT = 3000;

const server = http.createServer((req, res) => {
    res.writeHead(200, {
        "Content-Type": "text/plain"
    });

    res.end("DevOps CI/CD Pipeline is Working!\n");
});

server.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
