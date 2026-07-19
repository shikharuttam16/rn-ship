import { promises as fs } from 'node:fs';
import path from 'node:path';

import type { PackageJson } from '../models/PackageJson.js';
import { ScannerError } from '../errors/ScannerError.js';

export class PackageJsonReader {
    async read(projectRoot: string): Promise<PackageJson> {
        const packageJsonPath = path.join(projectRoot, 'package.json');

        try{
            const content = await fs.readFile(packageJsonPath, 'utf-8');
            return JSON.parse(content) as PackageJson;
        } catch (error) {
            throw new ScannerError(`Unable to read package.json at ${packageJsonPath}: ${(error as Error).message}`);
        }
    }
}