import type { Response } from 'express';
export declare class FilesController {
    downloadFile(filename: string, res: Response): Promise<void>;
}
