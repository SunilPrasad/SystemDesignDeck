import { Concept } from "../types";

export const concepts: Concept[] = [
  {
    id: "1",
    title: "Load Balancing",
    summary:
      "Distributes incoming network traffic across multiple servers to ensure no single server is overwhelmed.",
    difficulty: "Beginner",
    imageUrl: "https://picsum.photos/seed/loadbalancer/400/300",
    details:
      "Load balancing is a critical component of any scalable system. It distributes incoming requests across a pool of backend servers, improving responsiveness and availability.\n\nCommon algorithms include Round Robin, Least Connections, and IP Hash. Load balancers can operate at Layer 4 (transport) or Layer 7 (application) of the OSI model.\n\nPopular solutions include NGINX, HAProxy, and cloud-native options like AWS ALB/NLB. Health checks ensure traffic is only routed to healthy instances.\n\nKey considerations:\n- Session persistence (sticky sessions)\n- SSL termination\n- Geographic distribution\n- Active-active vs active-passive configurations",
  },
  {
    id: "2",
    title: "Caching",
    summary:
      "Stores frequently accessed data in fast storage to reduce latency and database load.",
    difficulty: "Beginner",
    imageUrl: "https://picsum.photos/seed/caching/400/300",
    details:
      "Caching improves performance by storing copies of data in a location that allows faster access than the original source.\n\nCache strategies include:\n- Write-through: Data is written to cache and database simultaneously\n- Write-back: Data is written to cache first, then asynchronously to the database\n- Write-around: Data is written directly to the database, bypassing cache\n- Cache-aside (Lazy loading): Application checks cache first, loads from DB on miss\n\nPopular caching solutions include Redis, Memcached, and CDNs for static content. Cache invalidation remains one of the hardest problems in computer science.\n\nKey considerations:\n- TTL (Time to Live) policies\n- Cache eviction strategies (LRU, LFU, FIFO)\n- Cache stampede prevention\n- Consistency between cache and source of truth",
  },
  {
    id: "3",
    title: "Database Sharding",
    summary:
      "Partitions data across multiple database instances to improve scalability and performance.",
    difficulty: "Advanced",
    imageUrl: "https://picsum.photos/seed/sharding/400/300",
    details:
      "Database sharding is a horizontal scaling strategy that splits data across multiple database instances (shards), each holding a subset of the total data.\n\nSharding strategies:\n- Range-based: Data is split by ranges of a shard key (e.g., user IDs 1-1000 on shard 1)\n- Hash-based: A hash function determines which shard stores each record\n- Geographic: Data is partitioned by user location\n- Directory-based: A lookup table maps each record to its shard\n\nChallenges include cross-shard queries, rebalancing data when adding shards, maintaining referential integrity, and handling hotspots.\n\nKey considerations:\n- Choosing the right shard key is critical\n- Join operations become complex across shards\n- Consistent hashing helps with rebalancing\n- Consider whether you truly need sharding vs read replicas",
  },
  {
    id: "4",
    title: "Message Queues",
    summary:
      "Enables asynchronous communication between services by buffering messages for reliable delivery.",
    difficulty: "Intermediate",
    imageUrl: "https://picsum.photos/seed/messagequeue/400/300",
    details:
      "Message queues provide asynchronous communication between distributed system components. Producers send messages to a queue, and consumers process them independently.\n\nBenefits:\n- Decouples services, allowing independent scaling\n- Smooths out traffic spikes by buffering requests\n- Provides reliability through message persistence\n- Enables retry logic for failed operations\n\nPopular implementations include RabbitMQ, Apache Kafka, Amazon SQS, and Redis Streams. Each has different strengths for various use cases.\n\nPatterns:\n- Point-to-point: One producer, one consumer\n- Publish-subscribe: Messages broadcast to multiple consumers\n- Dead letter queues: Handle messages that can't be processed\n- Priority queues: Process high-priority messages first\n\nKey considerations:\n- At-least-once vs exactly-once delivery\n- Message ordering guarantees\n- Backpressure handling\n- Idempotent consumers",
  },
  {
    id: "5",
    title: "CAP Theorem",
    summary:
      "States that a distributed system can only guarantee two of three properties: Consistency, Availability, and Partition Tolerance.",
    difficulty: "Intermediate",
    imageUrl: "https://picsum.photos/seed/captheorem/400/300",
    details:
      "The CAP Theorem, proposed by Eric Brewer in 2000, states that a distributed data store cannot simultaneously provide more than two of the following three guarantees:\n\n- Consistency (C): Every read returns the most recent write or an error\n- Availability (A): Every request receives a non-error response (without guarantee of the most recent write)\n- Partition Tolerance (P): The system continues to operate despite network partitions\n\nSince network partitions are inevitable in distributed systems, the practical choice is between CP and AP systems.\n\nCP systems (e.g., HBase, MongoDB): Sacrifice availability during partitions to maintain consistency. Good for financial systems where accuracy is critical.\n\nAP systems (e.g., Cassandra, DynamoDB): Sacrifice consistency during partitions to remain available. Good for social media or caching where eventual consistency is acceptable.\n\nKey considerations:\n- PACELC theorem extends CAP to include latency tradeoffs\n- Most real systems offer tunable consistency\n- Eventual consistency is often a practical compromise\n- Understanding CAP helps make informed infrastructure decisions",
  },
];
