export const CONFIG_DOCS = `
# Hytale Configuration Files

## Overview
Hytale uses the BuilderCodec system for configuration file serialization/deserialization.

## Creating a Config Class

Key requirements:
- BuilderCodec<T> defined for serialization
- **Keys MUST be capitalized** — lowercase keys throw errors at load time
- Each stored variable needs its own Codec field
- Initialize fields with sensible defaults

### Config Class Template
\`\`\`java
public class MyConfig {
    public static final BuilderCodec<MyConfig> CODEC = BuilderCodec.builder(MyConfig.class, MyConfig::new)
        .append(new KeyedCodec<Integer>("SomeValue", Codec.INTEGER),
                (config, value) -> config.someValue = value,
                (config) -> config.someValue).add()
        .append(new KeyedCodec<String>("SomeString", Codec.STRING),
                (config, value) -> config.someString = value,
                (config) -> config.someString).add()
        .build();

    private int someValue = 12;
    private String someString = "My default string";

    public MyConfig() {}

    public int getSomeValue() { return someValue; }
    public void setSomeValue(int value) { this.someValue = value; }
    public String getSomeString() { return someString; }
    public void setSomeString(String value) { this.someString = value; }
}
\`\`\`

## Loading Configuration in Plugin

Load in plugin constructor, save during setup:
\`\`\`java
public class ExamplePlugin extends JavaPlugin {
    private final Config<MyConfig> config = this.withConfig("MyConfig", MyConfig.CODEC);

    @Override
    public void setup() {
        config.save(); // Creates file if absent
    }
}
\`\`\`

## Accessing and Modifying Configuration

\`\`\`java
MyConfig myConfig = plugin.getConfig().get();
int value = myConfig.getSomeValue();
myConfig.setSomeValue(999);
plugin.getConfig().save(); // Persists across restarts
\`\`\`

## BuilderCodec Pattern

### Available Codec Types
- Codec.INTEGER
- Codec.STRING
- Codec.FLOAT
- Codec.DOUBLE
- Codec.BOOLEAN
- Codec.LONG

### Codec Field Pattern
\`\`\`java
.append(new KeyedCodec<Type>("CapitalizedKey", Codec.TYPE),
    (obj, value) -> obj.field = value,   // setter lambda
    (obj) -> obj.field)                  // getter lambda
.add()
\`\`\`

### Extending with Parent Codec
For classes extending another codec-serialized class:
\`\`\`java
BuilderCodec.builder(MyClass.class, MyClass::new, ParentClass.CODEC)
    // additional fields
    .build();
\`\`\`

## Key Constraints
- Codec keys MUST be capitalized (e.g., "SomeValue" not "someValue")
- Config files are located in the server's mods folder
- Config.save() creates the file if it doesn't exist yet
- Default values are used if the config file doesn't contain a key
- Use withConfig() in the plugin constructor, not in setup()
`;
