const url = process.argv[2];
const attempts = Number(process.argv[3] ?? 1);

for (let i = 1; i <= attempts; i++) {
    const html = await(await fetch(url)).text();
    const links = html.matchAll(/(?:src|href)="([^"]+\.(?:js|css))"/g);
    const assets = new Set([...links].map((m) => new URL(m[1], url).href));
    const failures = [];
    for (const asset of assets) {
        const res = await fetch(asset);
        if(!res.ok) failures.push(`${res.status} ${asset}`);
    }
    if(!html.includes("<title>Conversor de unidades</title>")) failures.push("title not found");
    if(failures.length == 0) {
        console.log(`Smoke test passed: ${assets.size} assets`);
        process.exit(0);
    }
    console.error(`Attempt ${i}/${attempts} failed \n ${failures.join("\n")}`);
    if(i < attempts) await new Promise((r) => setTimeout(r,10_000));
}
process.exit(1);