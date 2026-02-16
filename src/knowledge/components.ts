export const COMPONENTS_DOCS = `
# Hytale ECS Components & Persistent Data

## Overview
Hytale uses an Entity Component System (ECS) architecture. Components store data on entities (players, NPCs, etc.) and Systems tick over entities with specific components.

## Creating a Component

Create a class implementing Component<EntityStore>. Requirements:
- Define variables to store
- Create a BuilderCodec for serialization
- Implement setters/getters for codec integration
- Include copy constructor for cloning
- Override clone() method

### Example Component
\`\`\`java
public class YourPlayerData implements Component<EntityStore> {
    private int someInteger;
    private String someString;
    private Map<String, String> someMap;

    public static final BuilderCodec<YourPlayerData> CODEC =
        BuilderCodec.builder(YourPlayerData.class, YourPlayerData::new)
            .append(new KeyedCodec<>("SomeInteger", Codec.INTEGER),
                (data, value) -> data.someInteger = value,
                data -> data.someInteger)
            .add()
            .append(new KeyedCodec<>("SomeString", Codec.STRING),
                (data, value) -> data.someString = value,
                data -> data.someString)
            .add()
            .build();

    public YourPlayerData() {}

    // Copy constructor
    public YourPlayerData(YourPlayerData other) {
        this.someInteger = other.someInteger;
        this.someString = other.someString;
        this.someMap = new HashMap<>(other.someMap);
    }

    @Override
    public Component<EntityStore> clone() {
        return new YourPlayerData(this);
    }

    // Getters and setters...
}
\`\`\`

## Registering a Component

In your plugin's setup() method:
\`\`\`java
this.yourPlayerDataComponent = this.getEntityStoreRegistry()
    .registerComponent(
        YourPlayerData.class,
        "YourPlayerDataComponent",
        YourPlayerData.CODEC
    );
\`\`\`

## Using Components

### Persistence Methods
- **addComponent()** — temporary; removed when player leaves
- **putComponent()** — persistent; survives across sessions (saved to disk)

### Accessing Components
\`\`\`java
// ensureAndGetComponent auto-creates with defaults if absent
YourPlayerData customData = store.ensureAndGetComponent(ref,
    YourPlugin.instance().getYourPlayerDataComponent());

// Or get without auto-creating (may return null)
YourPlayerData data = store.getComponent(ref, YourPlugin.instance().getYourPlayerDataComponent());
\`\`\`

## BuilderCodec System

The BuilderCodec serializes/deserializes component data. **Keys must be capitalized** — lowercase keys throw errors at load time.

### Available Codec Types
- Codec.INTEGER
- Codec.STRING
- Codec.FLOAT
- Codec.DOUBLE
- Codec.BOOLEAN
- Codec.LONG

### Codec Pattern
\`\`\`java
BuilderCodec.builder(MyClass.class, MyClass::new)
    .append(new KeyedCodec<Type>("CapitalizedKey", Codec.TYPE),
        (obj, value) -> obj.field = value,   // setter
        obj -> obj.field)                     // getter
    .add()
    .build();
\`\`\`

## Ticking Systems

Systems process entities with specific components each tick.

### Creating a Ticking System
\`\`\`java
public class MyTickingSystem extends EntityTickingSystem<EntityStore> {
    @Override
    public void tick(int index, ArchetypeChunk<EntityStore> chunk,
                     Store<EntityStore> store, CommandBuffer<EntityStore> commandBuffer) {
        YourPlayerData data = store.getComponent(
            chunk.getEntity(index), yourDataComponent);
        // Process data each tick
    }

    @Override
    public Query<EntityStore> getQuery() {
        return Player.getComponentType(); // Tick over players
    }
}
\`\`\`

### Registering a System
\`\`\`java
// In plugin setup()
this.getEntityStoreRegistry().registerSystem(new MyTickingSystem());
\`\`\`

## Common Built-in Components
- Player — player-specific data and methods (sendMessage, getDisplayName)
- TransformComponent — position and rotation (getPosition() returns Vector3d)
- UUIDComponent — entity UUID
- EntityStatMap — health, mana, etc. via DefaultEntityStatTypes
- Teleport — teleportation component (createForPlayer factory)
`;
