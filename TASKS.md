We are updating this extension for GNOME 49. Here are the tasks that must be done.

- [x] Activate ES6 module code (uncomment G45 sections)

- [x] Remove old imports code (delete NON-G45 sections)

- [x] Update `metadata-45.json` to include version 49 (currently only goes to 48)

- [x] May need to adjust module export statement (if internal references migrate to ES6 `import`)? (Already done - all exports and imports use ES6 syntax)

- [x] Update `getSettings()` import path (`ExtensionUtils` deprecated) (Already done - using this.getSettings() from Extension/ExtensionPreferences classes)

- [x] Update keybindings manager instantiation (no longer `Me.imports`) (Already done - using ES6 import statement)

- [x] Add tests for new functionality (Created comprehensive test suite with basic validation tests)
