export {};

declare global {
	interface Window {
		api: ElectronApi;
	}
}

interface ElectronApi {
	version: string;
	waitForServer: () => Promise<void>;
}
