import {type TestContext, test} from 'node:test';

import {validateNodeVersion} from './nodeVersion.js';

test.describe('validateNodeVersion', () => {
    test('accepts semver versions at or above Node.js 22', (t: TestContext) => {
        for (const version of ['22', '22.13', '22.13.0', '24', '24.1.0']) {
            t.assert.equal(validateNodeVersion(version), undefined);
        }
    });

    test('rejects versions below Node.js 22', (t: TestContext) => {
        t.assert.match(validateNodeVersion('21') ?? '', /22 or newer/);
        t.assert.match(validateNodeVersion('21.99.0') ?? '', /22 or newer/);
    });

    test('rejects invalid and range-only syntax', (t: TestContext) => {
        for (const version of ['', 'latest', '^24', '>=22', '22.x', 'v24']) {
            t.assert.match(validateNodeVersion(version) ?? '', /node-semver format/);
        }
    });
});
