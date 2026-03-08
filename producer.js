const { kafka } = require("./client");
const { Partitioners } = require("kafkajs");
const readline = require("readline");

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

async function init() {

    const producer = kafka.producer({
        createPartitioner: Partitioners.LegacyPartitioner
    });

    await producer.connect();

    rl.setPrompt("> ");
    rl.prompt();

    rl.on("line", async (line) => {

        const [riderName, location] = line.split(" ");

        await producer.send({
            topic: "rider-updated",
            messages: [{
                partition: location.toLowerCase() === "north" ? 0 : 1,
                key: "location-update",
                value: JSON.stringify({
                    name: riderName,
                    region: location
                })
            }]
        });

        console.log("Message sent");
        rl.prompt();

    }).on("close", async () => {

        await producer.disconnect();
        process.exit(0);

    });
}

init();