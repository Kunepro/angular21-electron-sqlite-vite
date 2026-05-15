const esbuild = require("esbuild");
const path = require("path");

const isWatch = process.argv.includes("--watch");

const options = {
	entryPoints: [path.join(__dirname, "main.ts")],
	bundle:      true,
	platform:    "node",
	format:      "cjs",
	outfile:     path.join(__dirname, "../../dist/main.js"),
	external:    [
		"better-sqlite3",
		"electron",
	],
};

async function run() {
	if (isWatch) {
		const context = await esbuild.context(options);
		await context.watch();
		console.log("Watching Electron main process...");
		return;
	}

	await esbuild.build(options);
}

run().catch((error) => {
	console.error(error);
	process.exit(1);
});
