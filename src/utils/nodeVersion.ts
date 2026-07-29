import semver from 'semver';

import {MINIMUM_NODE_VERSION} from './constants.js';

const VERSION_PATTERN = /^\d+(?:\.\d+){0,2}$/u;
const FORMAT_ERROR =
    'Node.js version must use node-semver format, for example 24, 24.1, or 24.1.0.';

export function validateNodeVersion(value: string | undefined): string | undefined {
    if (!value || !VERSION_PATTERN.test(value) || !semver.validRange(value)) {
        return FORMAT_ERROR;
    }

    const version = semver.minVersion(value);
    if (!version || semver.lt(version, `${MINIMUM_NODE_VERSION}.0.0`)) {
        return `Node.js version must be ${MINIMUM_NODE_VERSION} or newer.`;
    }

    return undefined;
}
