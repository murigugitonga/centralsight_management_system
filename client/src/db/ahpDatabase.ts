import Dexie, {type EntityTable} from "dexie";

import type {SiteIssue} from '../types/ahp';

class AhpOfflineDatabase extends Dexie{
    issues!: EntityTable<SiteIssue, 'id'>;

    constructor(){
        super('AhpSiteOpsDB');
        this.version(1).stores({
            // indexed files for fast querying by role, site & sync state
            issues: '++id, uuid, SiteId, contractorId, status, severity, syncStatus, createdAt',
        });
    }
}

export const db = new AhpOfflineDatabase();

