import { createServer } from "https";
import { parse } from "url";
import next from "next";
import fs from "fs";
import { IncomingMessage, ServerResponse } from "http";

const app = next({ dev: true });
const handle = app.getRequestHandler();

const httpsOptions = {
    key: fs.readFileSync("./server.key"),
    cert: fs.readFileSync("./server.cert"),
};

app.prepare().then(() => {
    const server = createServer(
        httpsOptions,
        (req: IncomingMessage, res: ServerResponse) => {
            const parsedUrl = parse(req.url ?? "", true);
            handle(req, res, parsedUrl);
        }
    );

    server.on("error", (err) => {
        console.error("Server error:", err);
    });

    server.listen(3000, () => {
        console.log("> Ready on https://localhost:3000");
    });
});
