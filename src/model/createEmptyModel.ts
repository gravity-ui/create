import {DEFAULT_NODE_VERSION} from '../utils/constants.js';

import type {ProjectModel} from './types.js';

export function createEmptyModel(): ProjectModel {
    return {
        destination: '',
        projectName: '',
        language: 'ts',
        nodeVersion: DEFAULT_NODE_VERSION,
        frontend: false,
        hasBackend: false,
        packages: {dependencies: {}, devDependencies: {}},
        scripts: {},
    };
}
