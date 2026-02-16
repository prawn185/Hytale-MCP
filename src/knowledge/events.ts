export const EVENTS_DOCS = `
# Hytale Events System

## Overview
Hytale provides two event systems: global events (registered via EventRegistry) and ECS entity events (registered as EntityEventSystems).

## Global Events

### Creating an Event Handler
\`\`\`java
public class ExampleEvent {
    public static void onPlayerReady(PlayerReadyEvent event) {
        Player player = event.getPlayer();
        player.sendMessage(Message.raw("Welcome " + player.getDisplayName()));
    }
}
\`\`\`

### Registering Global Events
In plugin setup():
\`\`\`java
this.getEventRegistry().registerGlobal(
    PlayerReadyEvent.class,
    ExampleEvent::onPlayerReady
);
\`\`\`

## ECS Entity Events

Entity events use EntityEventSystem and run within the ECS context with access to Store, CommandBuffer, etc.

### Creating an Entity Event System
\`\`\`java
class ExampleCancelCraft extends
    EntityEventSystem<EntityStore, CraftRecipeEvent.Pre> {

    public ExampleCancelCraft() {
        super(CraftRecipeEvent.Pre.class);
    }

    @Override
    public void handle(int index,
            @Nonnull ArchetypeChunk<EntityStore> archetypeChunk,
            @Nonnull Store<EntityStore> store,
            @Nonnull CommandBuffer<EntityStore> commandBuffer,
            @Nonnull CraftRecipeEvent.Pre craftRecipeEvent) {

        CraftingRecipe recipe = craftRecipeEvent.getCraftedRecipe();
        if (recipe.getInput() != null) {
            for (MaterialQuantity mq : recipe.getInput()) {
                if (Objects.equals(mq.getItemId(), "Ingredient_Fibre")) {
                    craftRecipeEvent.setCancelled(true);
                    break;
                }
            }
        }
    }

    @Override
    public Query<EntityStore> getQuery() {
        return Archetype.empty();
    }
}
\`\`\`

### Registering Entity Event Systems
\`\`\`java
this.getEntityStoreRegistry().registerSystem(new ExampleCancelCraft());
\`\`\`

## Cancellable Events
Some events support cancellation via setCancelled(true). The CraftRecipeEvent.Pre example above demonstrates cancelling crafting if a specific ingredient is used.

## Known Event Types

### Global Events
- PlayerReadyEvent — player joins server and is ready
- PlayerPermissionChangeEvent.PermissionsAdded — permissions added to user
- PlayerPermissionChangeEvent.PermissionsRemoved — permissions removed
- PlayerGroupEvent.Added — user added to permission group
- PlayerGroupEvent.Removed — user removed from permission group
- GroupPermissionChangeEvent.Added — permissions added to group
- GroupPermissionChangeEvent.Removed — permissions removed from group

### ECS Entity Events
- CraftRecipeEvent.Pre — before crafting occurs (cancellable)

### Permission Event Examples
\`\`\`java
public static void onPermissionsAdded(
    PlayerPermissionChangeEvent.PermissionsAdded event) {
    UUID playerUUID = event.getPlayerUuid();
    Set<String> added = event.getAddedPermissions();
    System.out.println("Permissions added: " + added);
}

public static void onGroupAdded(PlayerGroupEvent.Added event) {
    UUID playerUUID = event.getPlayerUuid();
    String groupName = event.getGroupName();
    System.out.println("Player joined: " + groupName);
}
\`\`\`

### Registering Permission Events
\`\`\`java
EventRegistry events = this.getEventRegistry();

events.registerGlobal(
    PlayerPermissionChangeEvent.PermissionsAdded.class,
    PermissionListener::onPermissionsAdded
);

events.registerGlobal(
    PlayerGroupEvent.Added.class,
    PermissionListener::onGroupAdded
);
\`\`\`

## Key Constraints
- Global events use method references registered on EventRegistry
- ECS entity events extend EntityEventSystem and are registered on EntityStoreRegistry
- getQuery() in entity event systems determines which entities the event applies to
- Use Archetype.empty() if the event is not entity-specific
`;
