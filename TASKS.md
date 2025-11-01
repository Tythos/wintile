We are updating this extension for GNOME 49. Here are the tasks that must be done.

- [x] Activate ES6 module code (uncomment G45 sections)

- [ ] Remove old imports code (delete NON-G45 sections)

- [ ] Update `metadata-45.json` to include version 49 (currently only goes to 48)

- [ ] May need to adjust module export statement (if internal references migrate to ES6 `import`)?

- [ ] Update `getSettings()` import path (`ExtensionUtils` deprecated)

- [ ] Update keybindings manager instantiation (no longer `Me.imports`)

- [ ] Add tests for new functionality
