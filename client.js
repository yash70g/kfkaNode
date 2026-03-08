const { Kafka } = require("kafkajs");

exports.kafka = new Kafka({
    clientId: "rider-service",
    brokers: ["192.168.31.209:9092"],
});