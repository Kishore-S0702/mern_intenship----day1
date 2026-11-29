function delay(ms) {
    return new Promise(resolve => {
        setTimeout(resolve, ms);
    });
}

async function run() {
    console.log("Waiting...");

    await delay(2000);

    console.log("2 seconds completed!");
}

run();