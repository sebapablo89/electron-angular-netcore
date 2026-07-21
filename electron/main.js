const { app, BrowserWindow, ipcMain } = require('electron');
const path = require('path');
const http = require('http');
const { spawn } = require('child_process');

const isDev = !app.isPackaged;
const SERVER_PORT = 5010;
const SERVER_READY_TIMEOUT_MS = 30000;

let serverProcess = null;
let serverReadyPromise = null;

function startServer(){
    if(isDev){
        const env = {
            ...process.env,
            ASPNETCORE_URLS: `http://localhost:${SERVER_PORT}`,
            DOTNET_ENVIRONMENT: 'Development'
        };
        serverProcess = spawn('dotnet', ['run', '--no-launch-profile'],{
            cwd: path.join(__dirname, '../server'),
            env
        });
    }else{
        const env = {...process.env, ASPNETCORE_URLS: `http://localhost:${SERVER_PORT}`};
        const exePath = path.join(process.resourcesPath, 'server', 'publish', 'server.exe');
        serverProcess = spawn(exePath, { env });
    }

    serverProcess.stdout.on('data', (data) => console.log(`Server: ${data}`));
    serverProcess.stderr.on('data', (data) => console.error(`Server Error: ${data}`));
    serverProcess.on('error', (err) => console.error(`Server process failed to start: ${err.message}`));
    serverProcess.on('exit', (code, signal) => {
        if (code !== 0) {
            console.error(`Server process exited unexpectedly. code=${code} signal=${signal}`);
        }
    });
}

function stopServer(){
    if(serverProcess){
        serverProcess.kill();
        serverProcess = null;
    }
}

function waitForServerReady(timeoutMs = SERVER_READY_TIMEOUT_MS){
    const deadline = Date.now() + timeoutMs;
    let settled = false;

    return new Promise((resolve) => {
        const finish = () => {
            if (settled) {
                return;
            }
            settled = true;
            resolve();
        };

        const scheduleRetry = () => {
            if (settled) {
                return;
            }
            if(Date.now() > deadline){
                console.error('Server did not become ready within timeout');
                finish();
                return;
            }
            setTimeout(tryOnce, 1000);
        };

        const tryOnce = () => {
            const req = http.get(
                { host: '127.0.0.1', port: SERVER_PORT, path: '/api/health', timeout: 1000 },
                (res) => {
                    res.resume();
                    if(res.statusCode === 200) finish();
                    else scheduleRetry();
                }
            );

            req.on('timeout', () => {
                req.destroy(new Error('Health check timed out'));
            });

            req.on('error', () => {
                scheduleRetry();
            });
        };

        tryOnce();
    });
}

function createWindow() {
    const win = new BrowserWindow({
        width: 800,
        height: 600,
        show: false,
        webPreferences: {
            preload: path.join(__dirname, 'preload.js'),
            contextIsolation: true,
            nodeIntegration: false
        }
    });

    const pageReady = new Promise((resolve) => {
        win.webContents.once('did-finish-load', resolve);
        win.webContents.once('did-fail-load', resolve);
    });

    if(isDev){
        win.loadURL('http://localhost:4200');
        //win.webContents.openDevTools({mode: 'detach'});
    } else {
        win.loadFile(path.join(__dirname, '..', 'client', 'dist', 'client', 'index.html'));
    }

    return {win, pageReady};
}

async function createAndShowWindow(){
    const {win, pageReady} = createWindow();
    await Promise.all([pageReady, serverReadyPromise]);
    win.show();
}

ipcMain.handle('server:ready', () => serverReadyPromise);

app.whenReady().then(() => {
    startServer();
    serverReadyPromise = waitForServerReady();
    createAndShowWindow();

    app.on('activate', () => {
        if (BrowserWindow.getAllWindows().length === 0) {
            createAndShowWindow();
        }
    });
});

app.on('window-all-closed', () => {
    if (process.platform !== 'darwin') {
        stopServer();
        app.quit();
    }
});