export const SETUP_DOCS = `
# Hytale Plugin Project Setup

## Requirements
- Java 25 or later (JetBrains JDK 25, Adoptium OpenJDK 25)
- IntelliJ IDEA Community Edition (recommended)
- Gradle (recommended, wrapper included in template)

## Quick Start
Clone the official template:
\`\`\`bash
git clone https://github.com/HytaleModding/plugin-template.git MyFirstMod
\`\`\`

## Gradle Configuration

### build.gradle.kts
\`\`\`kotlin
repositories {
    maven {
        url = uri("https://maven.hytale.com/release")
    }
}

dependencies {
    implementation("com.hypixel.hytale:Server:+")
}
\`\`\`

### Maven Alternative (pom.xml)
\`\`\`xml
<repository>
    <id>hytale-release</id>
    <url>https://maven.hytale.com/release</url>
</repository>
<dependency>
    <groupId>com.hypixel.hytale</groupId>
    <artifactId>Server</artifactId>
    <version>LATEST_VERSION_HERE</version>
    <scope>provided</scope>
</dependency>
\`\`\`

## manifest.json
Plugin manifest declares:
- Entry point class (extends JavaPlugin)
- IncludesAssetPack: true/false (required for custom items/blocks)
- Does NOT declare commands (commands are registered in code)

## Plugin Entry Point

\`\`\`java
public class MyPlugin extends JavaPlugin {
    private static MyPlugin instance;

    public static MyPlugin instance() { return instance; }

    @Override
    public void setup() {
        instance = this;

        // Register commands
        this.getCommandRegistry().registerCommand(new MyCommand());

        // Register components
        this.getEntityStoreRegistry().registerComponent(
            MyComponent.class, "MyComponent", MyComponent.CODEC);

        // Register systems
        this.getEntityStoreRegistry().registerSystem(new MySystem());

        // Register events
        this.getEventRegistry().registerGlobal(
            PlayerReadyEvent.class, MyListener::onPlayerReady);

        // Register interactions (codecs)
        this.getCodecRegistry(Interaction.CODEC)
            .register("my_interaction", MyInteraction.class, MyInteraction.CODEC);

        // Configuration
        // Config<MyConfig> config = this.withConfig("MyConfig", MyConfig.CODEC);
        // config.save();
    }
}
\`\`\`

## Available Registries (from JavaPlugin)

| Registry | Method | Purpose |
|----------|--------|---------|
| CommandRegistry | getCommandRegistry() | Register commands |
| EntityStoreRegistry | getEntityStoreRegistry() | Components & systems |
| EventRegistry | getEventRegistry() | Global event listeners |
| CodecRegistry | getCodecRegistry(codec) | Custom codec types |

## Browsing the Server JAR

Use the patcher tool to decompile and explore the Hytale server:
1. Clone the patcher repository
2. Run \`python run.py setup\`
3. Decompiles com.hypixel package using Vineflower
4. Generates Maven project in hytale-server directory
5. Use IDE search (Ctrl+Shift+F) to find classes
6. Right-click → Find Usages to trace patterns

## Key SDK Classes

### Core
- JavaPlugin — plugin base class
- CommandContext — command execution context
- Message — message builder (Message.raw("text").color("#hex"))
- Store<EntityStore> — entity component storage
- CommandBuffer<EntityStore> — buffered component operations
- Ref<EntityStore> — entity reference

### Geometry
- Vector3i — integer vector (public fields x, y, z)
- Vector3d — double vector (public fields x, y, z)
- Transform — position + rotation
- Rotation — yaw, pitch, roll

### Player
- Player — player component (sendMessage, getDisplayName)
- PlayerRef — player reference (getTransform, getPosition)
- TransformComponent — entity position/rotation
- UUIDComponent — entity UUID

### Entity
- Component<EntityStore> — base component interface
- EntityTickingSystem<EntityStore> — ticking system base
- EntityEventSystem<EntityStore, E> — entity event system base
- ArchetypeChunk — chunk of entities matching a query
- Archetype — entity archetype for queries

### Data
- BuilderCodec<T> — serialization/deserialization
- KeyedCodec<T> — named codec field
- Codec — built-in types (INTEGER, STRING, FLOAT, etc.)
`;
