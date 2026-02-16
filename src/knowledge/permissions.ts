export const PERMISSIONS_DOCS = `
# Hytale Permission Management

## Core Concepts
- **Permission Node**: String identifier like "myplugin.feature.use"
- **Group**: Named collection of permissions (e.g., "Admin", "VIP", "Default")
- **Provider**: Backend system for storage/retrieval
- **Wildcard**: Patterns like "*" or "myplugin.*"

## Permission Check Order
1. User's direct permissions
2. Group permissions
3. Virtual groups (game-mode-based)
4. Default value (false if no match)

## PermissionsModule

Access via singleton:
\`\`\`java
PermissionsModule perms = PermissionsModule.get();
\`\`\`

### Available Operations
| Operation | Method |
|-----------|--------|
| Add user permissions | addUserPermission(uuid, permissions) |
| Remove user permissions | removeUserPermission(uuid, permissions) |
| Add group permissions | addGroupPermission(groupName, permissions) |
| Remove group permissions | removeGroupPermission(groupName, permissions) |
| Add user to group | addUserToGroup(uuid, groupName) |
| Remove user from group | removeUserFromGroup(uuid, groupName) |
| Get user's groups | getGroupsForUser(uuid) |
| Check permission | hasPermission(uuid, permissionNode) |

### Checking Permissions
\`\`\`java
boolean canUse = PermissionsModule.get()
    .hasPermission(playerUUID, "myplugin.feature.use");

// With default value
boolean canUse = PermissionsModule.get()
    .hasPermission(playerUUID, "myplugin.feature.use", true);

// Via PermissionHolder interface
if (player.hasPermission("myplugin.admin.manage")) { ... }
\`\`\`

### Managing User Permissions
\`\`\`java
PermissionsModule perms = PermissionsModule.get();

// Single or multiple permissions
Set<String> newPerms = Set.of(
    "myplugin.vip.chat",
    "myplugin.vip.fly",
    "myplugin.vip.kit"
);
perms.addUserPermission(playerUUID, newPerms);

// Remove
perms.removeUserPermission(playerUUID, Set.of("myplugin.vip.fly"));
\`\`\`

### Managing Groups
\`\`\`java
// Add permissions to group (auto-creates group)
perms.addGroupPermission("VIP", Set.of(
    "myplugin.vip.chat",
    "myplugin.vip.fly"
));

// User-group membership
perms.addUserToGroup(playerUUID, "VIP");
perms.removeUserFromGroup(playerUUID, "VIP");
Set<String> groups = perms.getGroupsForUser(playerUUID);
\`\`\`

## Built-in Groups
| Group | Permissions | Purpose |
|-------|-------------|---------|
| OP | * (all) | Server operators |
| Default | None | Base group for all |

## Wildcard Patterns
| Pattern | Meaning |
|---------|---------|
| * | All permissions |
| myplugin.* | All in namespace |
| -* | Deny all |
| -myplugin.admin.* | Deny admin namespace |

Negation takes precedence at each level.

\`\`\`java
perms.addGroupPermission("Admin", Set.of("*"));
perms.addGroupPermission("Moderator", Set.of("myplugin.*"));
perms.addGroupPermission("Helper", Set.of("*", "-myplugin.admin.*"));
\`\`\`

## Built-in Permission Nodes

### Command Permissions
\`\`\`java
HytalePermissions.fromCommand("gamemode");
// Result: "hytale.command.gamemode"

HytalePermissions.fromCommand("gamemode", "creative");
// Result: "hytale.command.gamemode.creative"
\`\`\`

### Common Nodes
| Permission | Description |
|------------|-------------|
| hytale.command.op.add | Add to OP group |
| hytale.command.op.remove | Remove from OP group |
| hytale.editor.brush.use | Brush tools |
| hytale.editor.prefab.use | Prefabs |
| hytale.editor.selection.use | Selection tools |
| hytale.editor.history | Undo/redo |
| hytale.camera.flycam | Fly camera |

## Permission Events
| Event | Trigger |
|-------|---------|
| PlayerPermissionChangeEvent.PermissionsAdded | Permissions added to user |
| PlayerPermissionChangeEvent.PermissionsRemoved | Permissions removed |
| PlayerGroupEvent.Added | User added to group |
| PlayerGroupEvent.Removed | User removed from group |
| GroupPermissionChangeEvent.Added | Permissions added to group |
| GroupPermissionChangeEvent.Removed | Permissions removed from group |

## Custom Permission Providers

Implement PermissionProvider for database/external storage:

\`\`\`java
public class DatabasePermissionProvider implements PermissionProvider {
    @Nonnull
    @Override
    public String getName() { return "DatabasePermissionProvider"; }

    @Override
    public void addUserPermissions(@Nonnull UUID uuid, @Nonnull Set<String> permissions) {
        // Save to database
    }

    @Override
    public void removeUserPermissions(@Nonnull UUID uuid, @Nonnull Set<String> permissions) {
        // Remove from database
    }

    @Override
    public Set<String> getUserPermissions(@Nonnull UUID uuid) {
        return Set.of();
    }

    // Group methods: addGroupPermissions, removeGroupPermissions, getGroupPermissions
    // Membership: addUserToGroup, removeUserFromGroup, getGroupsForUser
}
\`\`\`

### Registering a Provider
\`\`\`java
PermissionsModule.get().addProvider(new DatabasePermissionProvider());
\`\`\`

### Replacing Default Provider
\`\`\`java
PermissionsModule perms = PermissionsModule.get();
perms.removeProvider(perms.getFirstPermissionProvider());
perms.addProvider(new DatabasePermissionProvider());
\`\`\`
Warning: Removing default provider disables /op self.

## Best Practices
- Use namespace.category.action naming: "myplugin.admin.ban"
- Define constants: public static final String ADMIN_BAN = "myplugin.admin.ban";
- Custom providers MUST be thread-safe (ReadWriteLock or ConcurrentHashMap)
- Handle missing groups gracefully — Hytale auto-assigns game-mode groups

## In-Game Commands
- /op self — Toggle own OP status
- /op add <player> — Add to OP group
- /perm --help — Full permission management help
- /perm user add <uuid> <perm> — Add permission
- /perm group add <group> <perm> — Add to group
`;
