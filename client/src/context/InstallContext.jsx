import { createContext, useCallback, useContext, useEffect, useState } from 'react';
import InstallHelp from '../components/InstallHelp';

const InstallContext = createContext({
    canInstall: false,
    installed: false,
    install: () => { },
});

export const useInstall = () => useContext(InstallContext);

const isStandalone = () =>
    window.matchMedia('(display-mode: standalone)').matches ||
    window.navigator.standalone === true;

export function InstallProvider({ children }) {
    const [deferred, setDeferred] = useState(() => window.deferredInstallPrompt || null);
    const [installed, setInstalled] = useState(isStandalone);
    const [helpOpen, setHelpOpen] = useState(false);

    useEffect(() => {
        const onReady = () => setDeferred(window.deferredInstallPrompt);
        const onInstalled = () => {
            window.deferredInstallPrompt = null;
            setDeferred(null);
            setInstalled(true);
        };

        window.addEventListener('installready', onReady);
        window.addEventListener('appinstalled', onInstalled);
        return () => {
            window.removeEventListener('installready', onReady);
            window.removeEventListener('appinstalled', onInstalled);
        };
    }, []);

    const install = useCallback(async () => {
        if (deferred) {
            deferred.prompt();
            await deferred.userChoice;
            // Oru event oru thadavai mattum use pannalaam
            window.deferredInstallPrompt = null;
            setDeferred(null);
        } else {
            setHelpOpen(true);
        }
    }, [deferred]);

    return (
        <InstallContext.Provider value={{ canInstall: Boolean(deferred), installed, install }}>
            {children}
            <InstallHelp open={helpOpen} onClose={() => setHelpOpen(false)} />
        </InstallContext.Provider>
    );
}