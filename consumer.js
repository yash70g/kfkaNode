const { kafka } = require("./client");
const group=process.argv[2];
async function init() {
    const consumer = kafka.consumer({ groupId: group });

    await consumer.connect();

    await consumer.subscribe({
        topic: "rider-updated",
        fromBeginning: true
    });

    await consumer.run({
        eachMessage: async ({ topic, partition, message }) => {
            console.log(
                `PRT:[${topic} | ${partition}] ${group}, ${message.key} : ${message.value.toString()}`
            );
        }
    });
}

init();