export const WORLDGEN_DOCS = `
# Hytale World Generation

## Overview
Custom world generators can be implemented within plugins. Configure a world to use your custom generator.

## IWorldGen Interface

\`\`\`java
public interface IWorldGen {
    CompletableFuture<GeneratedChunk> generate(int seed, long index, int x, int z, LongPredicate stillNeeded);
    Transform[] getSpawnPoints(int seed);
}
\`\`\`

### Methods

**generate(seed, index, x, z, stillNeeded)**
- seed: World seed for deterministic generation
- index: Chunk index
- x, z: Chunk coordinates
- stillNeeded: Predicate to check if chunk is still needed (for async cancellation)
- Returns: CompletableFuture<GeneratedChunk> — async chunk generation

**getSpawnPoints(seed)**
- seed: World seed
- Returns: Array of Transform objects representing valid spawn locations

## Chunk Storage Customization

The system supports custom chunk storage providers:
- Empty storage (no disk loading)
- Database-backed (e.g., MySQLChunkStorageProvider)
- Custom file formats

Implement the chunk storage interface to create alternative storage solutions.

## Asset System & Codecs

The asset system uses Codecs for serializing/deserializing data. Custom asset types defined server-side automatically:
- Generate schemas
- Appear in the client-side asset editor
- No additional configuration needed

## Key Concepts
- World generation is fully async (CompletableFuture)
- Plugins can define custom terrain logic
- stillNeeded predicate allows cancellation of no-longer-needed chunks
- Spawn points are seed-deterministic
- Custom storage providers can replace default file-based storage
`;
