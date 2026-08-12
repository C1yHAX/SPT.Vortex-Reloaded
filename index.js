const GAME_ID = 'eftsptaki';
const GAME_NAME = 'Escape From Tarkov: SPT';

const path = require('path');
const { fs, util } = require('vortex-api');

const SERVER_DIRS = ['SPT_Runtime', 'SPT'];
const SERVER_VERSION_PREFIX = 'SPT.Server/';

function main(context) {

    context.requireExtension('modtype-bepinex');

    context.registerGame({
        id: GAME_ID,
        name: GAME_NAME,
        mergeMods: true,
        supportedTools: [],
        queryModPath: () => '.',
        logo: 'gameart.jpg',
        getGameVersion: getGameVersion,
        executable: () => {
            return process.platform === 'win32'
            ? 'SPT.Server.cmd'
            : 'SPT.Server.sh';
        },
        requiredFiles: [
            'EscapeFromTarkov.exe',
        ],
        setup: prepareForModding,
        environment: {},
        details: {},
    });
}

async function findServerDir(gameDir) {
    for (const dir of SERVER_DIRS) {
        const candidate = path.join(gameDir, dir);
        try {
            await fs.statAsync(candidate);
            return candidate;
        } catch (err) {
        }
    }
    return null;
}

async function getGameVersion(gameDir) {
    const serverDir = await findServerDir(gameDir);
    if (serverDir === null) {
        throw new util.DataInvalid('Neither SPT_Runtime nor SPT was found in the game folder');
    }

    try {
        const raw = await fs.readFileAsync(path.join(serverDir, 'SPT.Server.deps.json'), { encoding: 'utf8' });
        const entry = Object.keys(JSON.parse(raw).libraries || {})
            .find(key => key.startsWith(SERVER_VERSION_PREFIX));
        if (entry !== undefined) {
            return entry.slice(SERVER_VERSION_PREFIX.length).split('-')[0].split('+')[0];
        }
    } catch (err) {
    }

    try {
        const core = await fs.readFileAsync(
            path.join(serverDir, 'SPT_Data', 'configs', 'core.json'), { encoding: 'utf8' });
        const tarkovVersion = JSON.parse(core).compatibleTarkovVersion;
        if (tarkovVersion !== undefined) {
            return tarkovVersion;
        }
    } catch (err) {
    }

    throw new util.DataInvalid('Could not read the SPT version from this folder');
}

async function prepareForModding(discovery) {
    const gameDir = discovery.path;

    await fs.copyAsync(
        path.join(__dirname, 'wrappers', 'spt-server.cmd'),
        path.join(gameDir, 'SPT.Server.cmd'),
        { overwrite: true }
    );

    const linuxTarget = path.join(gameDir, 'SPT.Server.sh');
    await fs.copyAsync(
        path.join(__dirname, 'wrappers', 'spt-server.sh'),
        linuxTarget,
        { overwrite: true }
    );
    await fs.chmodAsync(linuxTarget, 0o755);

    const serverDir = await findServerDir(gameDir);
    if (serverDir !== null) {
        await fs.ensureDirWritableAsync(path.join(serverDir, 'user', 'mods'));
    }

    return fs.ensureDirWritableAsync(path.join(gameDir, 'BepInEx', 'plugins'));
}

module.exports = {
    default: main,
};
