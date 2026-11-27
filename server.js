const { createServer: createHttpsServer } = require("https");
const { createServer: createHttpServer } = require("http");
const { parse } = require("url");
const next = require("next");
const fs = require("fs");
const dev = process.env.NODE_ENV !== "production";
const app = next({ dev });
const handle = app.getRequestHandler();
const keyPath = "./certificates/localhost.key";
const certPath = "./certificates/localhost.crt";
const hasCertificates = fs.existsSync(keyPath) && fs.existsSync(certPath);
const requestListener = (req, res) => {
	const parsedUrl = parse(req.url, true);
	handle(req, res, parsedUrl);
};
app.prepare().then(() => {
	const onListen = (err) => {
		if (err) throw err;
		console.log(`> Server started on ${hasCertificates ? "https" : "http"}://localhost:3000`);
	};
	if (hasCertificates) {
		const httpsOptions = {
			key: fs.readFileSync(keyPath),
			cert: fs.readFileSync(certPath),
		};
		createHttpsServer(httpsOptions, requestListener).listen(3000, onListen);
	} else {
		createHttpServer(requestListener).listen(3000, onListen);
	}
});