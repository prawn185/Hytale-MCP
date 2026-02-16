export const COMMANDS_DOCS = `
# Hytale Commands API

## Command Class Hierarchy

All command types extend BaseCommand. Four primary types:

| Class | Thread | World Access | Best Use |
|-------|--------|--------------|----------|
| AbstractAsyncCommand | Background | No | Server-wide operations |
| AbstractPlayerCommand | World | Yes | Player-specific actions |
| AbstractTargetPlayerCommand | World | Yes | Targeting specific players |
| AbstractTargetEntityCommand | World | Yes | Ray-cast entity interaction |

### AbstractAsyncCommand
Runs on a background thread, no world access. Cannot modify Stores/Refs without first accessing a world.

\`\`\`java
public class ServerRulesCommand extends AbstractAsyncCommand {
    public ServerRulesCommand() {
        super("rules", "Lists the servers rules");
    }

    @Override
    protected CompletableFuture<Void> executeAsync(@Nonnull CommandContext context) {
        context.sendMessage(Message.raw("The only rule is there are no rules."));
        return CompletableFuture.completedFuture(null);
    }
}
\`\`\`

### AbstractPlayerCommand
Tied to a specific player and world, allows safe modification of Stores and Refs. Runs on the world thread — avoid long IO operations.

Parameters in execute method:
- CommandContext - command execution info
- Store<EntityStore> - entity component access
- Ref<EntityStore> - player entity reference
- PlayerRef - player-specific reference
- World - execution world

\`\`\`java
public class ExampleCommand extends AbstractPlayerCommand {
    public ExampleCommand() {
        super("test", "Super test command!");
    }

    @Override
    protected void execute(@Nonnull CommandContext commandContext,
                          @Nonnull Store<EntityStore> store,
                          @Nonnull Ref<EntityStore> ref,
                          @Nonnull PlayerRef playerRef,
                          @Nonnull World world) {
        Player player = store.getComponent(ref, Player.getComponentType());
        TransformComponent transform = store.getComponent(ref, TransformComponent.getComponentType());
        player.sendMessage(Message.raw("Transform: " + transform.getPosition()));
    }
}
\`\`\`

### AbstractTargetPlayerCommand
Extends player commands with automatic \`--player <value>\` argument to target specific players. Thread-safe with automatic world threading.

### AbstractTargetEntityCommand
Uses ray-casting to target entities the player is looking at. Automatically threads to the appropriate world containing the targeted entity.

\`\`\`java
@Override
protected void execute(CommandContext context, Store<EntityStore> store,
                       Ref<EntityStore> ref, World world) {
    EntityStatMap stats = store.getComponent(ref, EntityStatMap.getComponentType());
    if (stats != null) {
        context.sendMessage(Message.raw("This entity has no stats!"));
        return;
    }
}
\`\`\`

## Argument System

### Argument Types

**Required Arguments** — Must be provided, parsed left-to-right:
\`\`\`java
this.healthArg = this.withRequiredArg("health", "Amount to heal player", ArgTypes.FLOAT);
\`\`\`

**Optional Arguments** — Use \`--key value\` syntax, returns null if absent:
\`\`\`java
this.messageArg = this.withOptionalArg("message", "Message to print", ArgTypes.STRING);
\`\`\`

**Default Arguments** — Returns specified default if not provided:
\`\`\`java
this.healthArg = this.withDefaultArg("health", "Amount to heal", ArgTypes.FLOAT, 100f, "Default: 100");
\`\`\`

**Flag Arguments** — Boolean switches without values:
\`\`\`java
this.debugArg = this.withFlagArg("debug", "Add debug logs");
\`\`\`

### Available ArgTypes
- ArgTypes.STRING
- ArgTypes.INTEGER
- ArgTypes.BOOLEAN
- ArgTypes.FLOAT
- ArgTypes.DOUBLE
- ArgTypes.UUID
- ArgTypes.PLAYER_REF

### Retrieving Argument Values
\`\`\`java
float healthValue = this.healthArg.get(commandContext);
boolean debugMode = this.debugArg.get(commandContext);
\`\`\`

### Complete Argument Example
\`\`\`java
public class HealPlayerCommand extends AbstractTargetPlayerCommand {
    private final DefaultArg<Float> healthArg;
    private final OptionalArg<String> messageArg;
    private final FlagArg debugArg;

    public HealPlayerCommand() {
        super("healplayer", "Healing a player for an amount of HP");
        this.healthArg = this.withDefaultArg("health", "Amount to heal",
                                              ArgTypes.FLOAT, 100f, "Default: 100");
        this.messageArg = this.withOptionalArg("message", "Message", ArgTypes.STRING);
        this.debugArg = this.withFlagArg("debug", "Add debug logs");
    }

    @Override
    protected void execute(@NonNullDecl CommandContext commandContext,
                          @NullableDecl Ref<EntityStore> ref,
                          @NonNullDecl Ref<EntityStore> ref1,
                          @NonNullDecl PlayerRef playerRef,
                          @NonNullDecl World world,
                          @NonNullDecl Store<EntityStore> store) {
        if (this.debugArg.get(commandContext)) {
            commandContext.sendMessage(Message.raw("Debugging enabled"));
        }
        EntityStatMap stats = store.getComponent(ref, EntityStatMap.getComponentType());
        int healthIdx = DefaultEntityStatTypes.getHealth();
        stats.addStatValue(healthIdx, healthArg.get(commandContext));
    }
}
\`\`\`

## Argument Validators

### Built-in Validators
\`\`\`java
OptionalArg<Integer> healAmount = withOptionalArg("amount", "Heal Amount", ArgTypes.INTEGER)
    .addValidator(Validators.greaterThan(0))
    .addValidator(Validators.lessThan(1000));
\`\`\`

Common validators: greaterThan(), lessThan(), or(), max(), range()

### Custom Validators
Implement \`com.hypixel.hytale.codec.validation.Validator\`:
\`\`\`java
public class MyCustomValidator implements Validator<String> {
    private final String value;

    public MyCustomValidator(String value) {
        this.value = value;
    }

    @Override
    public void accept(@Nullable String input, @Nonnull ValidationResults results) {
        if (this.value.equalsIgnoreCase(input)) {
            results.fail("The given role has been banned.");
        }
    }

    @Override
    public void updateSchema(SchemaContext context, @Nonnull Schema target) {
        throw new UnsupportedOperationException("Not implemented yet.");
    }
}
\`\`\`

## Permissions on Commands

\`\`\`java
public HealPlayerCommand() {
    super("healplayer", "heal a player");

    // Single permission
    requirePermission(HytalePermissions.fromCommand("rules"));

    // Multiple required permissions
    requirePermission(HytalePermissions.fromCommand("usercommands"));

    // Permission alternatives (OR logic)
    requirePermission(PermissionRules.or(
        HytalePermissions.fromCommand("moderator"),
        HytalePermissions.fromCommand("admin")
    ));
}
\`\`\`

## Command Variants & Aliases

\`\`\`java
public class GiveCommand extends AbstractPlayerCommand {
    private final RequiredArg<String> itemArg;

    public GiveCommand() {
        super("give", "Give item to yourself");
        this.itemArg = withRequiredArg("item", "Item", ArgTypes.STRING);
        addUsageVariant(new GiveOtherCommand());
        addAliases("gv", "gMe");
    }
}

public static class GiveOtherCommand extends AbstractAsyncCommand {
    private final RequiredArg<String> itemArg;
    private final RequiredArg<String> playerArg;

    public GiveOtherCommand() {
        super("Give item to another player"); // No command name for variants
        this.playerArg = withRequiredArg("player", "Target Player", ArgTypes.PLAYER_REF);
        this.itemArg = withRequiredArg("item", "Item", ArgTypes.STRING);
    }
}
\`\`\`

## Subcommands & Command Collections

Use AbstractCommandCollection for hierarchical structures:

\`\`\`java
public class UserCommandCollection extends AbstractCommandCollection {
    public UserCommandCollection() {
        super("user", "User commands");
        addSubCommand(new RulesCommand());
        addSubCommand(new TeleportCommand());
    }
}

public class AdminCommand extends AbstractCommandCollection {
    public AdminCommand() {
        super("admin", "Admin commands");
        addSubCommand(new UserCommandCollection());
        addSubCommand(new ServerCommandCollection());
    }
}
// Result: /admin user rules, /admin user teleport, /admin server restart
\`\`\`

## Command Registration

Register in plugin setup():
\`\`\`java
public class MyPlugin extends JavaPlugin {
    @Override
    public void setup() {
        this.getCommandRegistry().registerCommand(new ExampleCommand());
    }
}
\`\`\`
`;
