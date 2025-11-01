/**
 * Basic tests for WinTile extension
 * These tests validate the module structure and basic functionality
 */

import { strict as assert } from 'assert';
import { describe, it } from 'node:test';

describe('WinTile Extension Tests', () => {
    describe('Module Structure', () => {
        it('should have valid extension.js file', async () => {
            const fs = await import('fs');
            const path = await import('path');
            const extensionPath = path.join(process.cwd(), 'extension.js');
            assert.ok(fs.existsSync(extensionPath), 'extension.js should exist');
        });

        it('should have valid prefs.js file', async () => {
            const fs = await import('fs');
            const path = await import('path');
            const prefsPath = path.join(process.cwd(), 'prefs.js');
            assert.ok(fs.existsSync(prefsPath), 'prefs.js should exist');
        });

        it('should have valid keybindings.js file', async () => {
            const fs = await import('fs');
            const path = await import('path');
            const keybindingsPath = path.join(process.cwd(), 'keybindings.js');
            assert.ok(fs.existsSync(keybindingsPath), 'keybindings.js should exist');
        });

        it('should have valid metadata.json file', async () => {
            const fs = await import('fs');
            const path = await import('path');
            const metadataPath = path.join(process.cwd(), 'metadata.json');
            assert.ok(fs.existsSync(metadataPath), 'metadata.json should exist');
        });

        it('should have valid metadata-45.json file', async () => {
            const fs = await import('fs');
            const path = await import('path');
            const metadata45Path = path.join(process.cwd(), 'metadata-45.json');
            assert.ok(fs.existsSync(metadata45Path), 'metadata-45.json should exist');
        });
    });

    describe('Metadata Validation', () => {
        it('should have valid metadata.json content', async () => {
            const fs = await import('fs');
            const path = await import('path');
            const metadataPath = path.join(process.cwd(), 'metadata.json');
            const metadataContent = fs.readFileSync(metadataPath, 'utf8');
            const metadata = JSON.parse(metadataContent);
            
            assert.ok(metadata.uuid, 'metadata should have uuid');
            assert.ok(metadata.name, 'metadata should have name');
            assert.ok(metadata.description, 'metadata should have description');
            assert.ok(metadata['shell-version'], 'metadata should have shell-version');
        });

        it('should support GNOME 49 in metadata-45.json', async () => {
            const fs = await import('fs');
            const path = await import('path');
            const metadata45Path = path.join(process.cwd(), 'metadata-45.json');
            const metadataContent = fs.readFileSync(metadata45Path, 'utf8');
            const metadata = JSON.parse(metadataContent);
            
            assert.ok(metadata['shell-version'], 'metadata-45 should have shell-version');
            assert.ok(
                metadata['shell-version'].includes('49'),
                'metadata-45 should support GNOME Shell 49'
            );
        });
    });

    describe('ES6 Module Syntax', () => {
        it('extension.js should use ES6 imports', async () => {
            const fs = await import('fs');
            const path = await import('path');
            const extensionPath = path.join(process.cwd(), 'extension.js');
            const content = fs.readFileSync(extensionPath, 'utf8');
            
            assert.ok(content.includes('import'), 'extension.js should use import statements');
            assert.ok(content.includes('export default'), 'extension.js should use export default');
        });

        it('prefs.js should use ES6 imports', async () => {
            const fs = await import('fs');
            const path = await import('path');
            const prefsPath = path.join(process.cwd(), 'prefs.js');
            const content = fs.readFileSync(prefsPath, 'utf8');
            
            assert.ok(content.includes('import'), 'prefs.js should use import statements');
            assert.ok(content.includes('export default'), 'prefs.js should use export default');
        });

        it('keybindings.js should use ES6 imports', async () => {
            const fs = await import('fs');
            const path = await import('path');
            const keybindingsPath = path.join(process.cwd(), 'keybindings.js');
            const content = fs.readFileSync(keybindingsPath, 'utf8');
            
            assert.ok(content.includes('import'), 'keybindings.js should use import statements');
            assert.ok(content.includes('export default'), 'keybindings.js should use export default');
        });

        it('should not contain deprecated Me.imports references', async () => {
            const fs = await import('fs');
            const path = await import('path');
            const extensionPath = path.join(process.cwd(), 'extension.js');
            const content = fs.readFileSync(extensionPath, 'utf8');
            
            assert.ok(!content.includes('Me.imports'), 'extension.js should not use Me.imports');
        });

        it('should not contain deprecated ExtensionUtils references', async () => {
            const fs = await import('fs');
            const path = await import('path');
            const extensionPath = path.join(process.cwd(), 'extension.js');
            const prefsPath = path.join(process.cwd(), 'prefs.js');
            const extensionContent = fs.readFileSync(extensionPath, 'utf8');
            const prefsContent = fs.readFileSync(prefsPath, 'utf8');
            
            assert.ok(!extensionContent.includes('ExtensionUtils'), 'extension.js should not import ExtensionUtils');
            assert.ok(!prefsContent.includes('ExtensionUtils'), 'prefs.js should not import ExtensionUtils');
        });
    });

    describe('Code Quality', () => {
        it('extension.js should have enable and disable methods', async () => {
            const fs = await import('fs');
            const path = await import('path');
            const extensionPath = path.join(process.cwd(), 'extension.js');
            const content = fs.readFileSync(extensionPath, 'utf8');
            
            assert.ok(content.includes('enable()'), 'extension.js should have enable method');
            assert.ok(content.includes('disable()'), 'extension.js should have disable method');
        });

        it('prefs.js should have fillPreferencesWindow method', async () => {
            const fs = await import('fs');
            const path = await import('path');
            const prefsPath = path.join(process.cwd(), 'prefs.js');
            const content = fs.readFileSync(prefsPath, 'utf8');
            
            assert.ok(content.includes('fillPreferencesWindow'), 'prefs.js should have fillPreferencesWindow method');
        });

        it('should have schema file', async () => {
            const fs = await import('fs');
            const path = await import('path');
            const schemaPath = path.join(process.cwd(), 'schemas', 'org.gnome.shell.extensions.wintile.gschema.xml');
            assert.ok(fs.existsSync(schemaPath), 'gschema.xml should exist');
        });
    });
});
