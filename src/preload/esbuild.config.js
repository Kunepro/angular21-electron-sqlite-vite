const esbuild = require("esbuild");
const path = require("path");

const isWatch = process.argv.includes("--watch");

const options = {
	entryPoints: [path.join(__dirname, "preload.ts")],
	bundle:      true,
	platform:    "node",
	format:      "cjs",
	outfile:     path.join(__dirname, "../../dist/preload.js"),
	external:    ["electron"],
};

async function run() {
	if (isWatch) {
		const context = await esbuild.context(options);
		await context.watch();
		console.log("Watching Electron preload script...");
		return;
	}

	await esbuild.build(options);
}

run().catch((error) => {
	console.error(error);
	process.exit(1);
});
