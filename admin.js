const { kafka } = require("./client");

async function init() {
    const admin = kafka.admin();
    await admin.connect();
    await admin.createTopics({
        topics: [
            {
                topic: "rider-updated",
                numPartitions: 2,
            },
        ],
    });
    console.log("Topic created");
    await admin.disconnect();
}

init();