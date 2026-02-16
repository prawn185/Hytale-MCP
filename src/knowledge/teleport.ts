export const TELEPORT_DOCS = `
# Hytale Player Teleportation

## Overview
Teleport players by attaching a Teleport component to a player entity with desired world and coordinates.

## Key Constraint
**You can only trigger teleports from a world where the player is currently present.** This is critical for cross-world teleportation logic.

## Required Components
- EntityStore reference
- Ref to EntityStore (the player)
- Target World destination
- Position coordinates (x, y, z)

## Transform Object
Encapsulates position and rotation:
- **Position**: Vector3d with x, y, z coordinates
- **Rotation**: Rotation object with yaw, pitch, and a third value (always 0)

## Implementation Pattern

### Teleport Utility Function
\`\`\`java
public static void teleportPlayer(
        Store<EntityStore> store,
        CommandBuffer<EntityStore> commandBuffer,
        Ref<EntityStore> playerRef,
        World targetWorld,
        double x, double y, double z,
        float yaw, float pitch) {

    Transform transform = new Transform(
        new Vector3d(x, y, z),
        new Rotation(yaw, pitch, 0)
    );

    Teleport teleport = Teleport.createForPlayer(targetWorld, transform);

    commandBuffer.putComponent(playerRef,
        Teleport.getComponentType(), teleport);
}
\`\`\`

### Simple Position Teleport
\`\`\`java
// Within an AbstractPlayerCommand execute method:
Transform transform = new Transform(
    new Vector3d(100, 64, 200),
    new Rotation(0, 0, 0)
);

Teleport teleport = Teleport.createForPlayer(world, transform);
commandBuffer.putComponent(ref, Teleport.getComponentType(), teleport);
\`\`\`

## Key Classes
- **Teleport** — Component for teleportation. Factory: Teleport.createForPlayer(world, transform)
- **Transform** — Position + rotation. Constructor: Transform(Vector3d position, Rotation rotation)
- **Vector3d** — 3D position. Public fields: x, y, z (NOT accessor methods)
- **Rotation** — Yaw, pitch, roll. Constructor: Rotation(yaw, pitch, roll)
- **World** — Target world instance

## Important Notes
- Vector3d uses public fields (position.x, position.y, position.z), NOT getters
- Get player position: playerRef.getTransform().getPosition() returns Vector3d
- Teleport is applied via putComponent on the CommandBuffer
- Use Teleport.getComponentType() to get the component type reference
- Teleport must originate from the player's current world
`;
