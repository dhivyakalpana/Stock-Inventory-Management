
import React, { useState } from 'react';
import { Keyboard, X } from 'lucide-react';
import './KeyboardShortcutsHelp.css';

function KeyboardShortcutsHelp() {
    const [isOpen, setIsOpen] = useState(false);

    const shortcuts = [
        { key: 'Alt + 1', action: 'Open Dashboard' },
        { key: 'Alt + 2', action: 'Open Products' },
        { key: 'Alt + 3', action: 'Open Inventory' },
        { key: 'Alt + 4', action: 'Open Orders' },
        { key: 'Alt + 5', action: 'Open Suppliers' }
    ];

    return (
        <div className="shortcuts-help">
            <button
                type="button"
                className="shortcuts-help-button"
                onClick={() => setIsOpen((previous) => !previous)}
                aria-label="Show keyboard shortcuts"
                title="Keyboard shortcuts"
            >
                <Keyboard size={19} />
            </button>

            {isOpen && (
                <div className="shortcuts-help-panel">
                    <div className="shortcuts-help-header">
                        <h6>Keyboard Shortcuts</h6>

                        <button
                            type="button"
                            onClick={() => setIsOpen(false)}
                            aria-label="Close shortcuts"
                        >
                            <X size={17} />
                        </button>
                    </div>

                    {shortcuts.map((shortcut) => (
                        <div className="shortcuts-help-row" key={shortcut.key}>
                            <span>{shortcut.action}</span>
                            <kbd>{shortcut.key}</kbd>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}

export default KeyboardShortcutsHelp;
