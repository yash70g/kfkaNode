# Setup
- setup zookeeper 
docker run -d -p 2181:2181 `
-e ZOOKEEPER_CLIENT_PORT=2181 `
-e ZOOKEEPER_TICK_TIME=2000 `
confluentinc/cp-zookeeper
setup kafka 
docker run -d -p 9092:9092 `
-e KAFKA_ZOOKEEPER_CONNECT=IP:2181 `
-e KAFKA_ADVERTISED_LISTENERS=PLAINTEXT://IP:9092 `
-e KAFKA_OFFSETS_TOPIC_REPLICATION_FACTOR=1 `
confluentinc/cp-kafka:7.4.0


RUn  producer
PS D:\prac\kafka> node producer.js                                                                         
(node:6788) TimeoutNegativeWarning: -1772949316049 is a negative number.
Timeout duration was set to 1.
(Use `node --trace-warnings ...` to show where the warning was created)
> tony NORTH
Message sent
> mia SOUTH
Message sent
> thor south
Message sent
> hulk north
Message sent

RUN consumers
PS D:\prac\kafka> node .\consumer.js user-1
(node:18592) TimeoutNegativeWarning: -1772949457326 is a negative number.
Timeout duration was set to 1.
(Use `node --trace-warnings ...` to show where the warning was created)
{"level":"INFO","timestamp":"2026-03-08T05:57:37.333Z","logger":"kafkajs","message":"[Consumer] Starting","groupId":"user-1"}
{"level":"INFO","timestamp":"2026-03-08T05:57:40.378Z","logger":"kafkajs","message":"[ConsumerGroup] Consumer has joined the group","groupId":"user-1","memberId":"rider-service-f8ab2306-0174-40c4-8630-79be5c3b9d65","leaderId":"rider-service-f8ab2306-0174-40c4-8630-79be5c3b9d65","isLeader":true,"memberAssignment":{"rider-updated":[0,1]},"groupProtocol":"RoundRobinAssigner","duration":3042}
PRT:[rider-updated | 0] user-1, location-update : {"name":"tony","region":"NORTH"}
PRT:[rider-updated | 1] user-1, location-update : {"name":"mia","region":"SOUTH"}
PRT:[rider-updated | 1] user-1, location-update : {"name":"thor","region":"south"}
PRT:[rider-updated | 0] user-1, location-update : {"name":"hulk","region":"north"}

