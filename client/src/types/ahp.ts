export type UserRole = 'CLIENT' | 'CONSULTANT' | 'CONTRACTOR';

export type IssueStatus = 'Logged' | 'Assigned' | 'Pending_Review' | 'Closed';

export type IssueSeverity = 'Low' | 'Medium' | 'High' | 'Critical';

export type IssueCategory = | 'Snag/Defect' | 'Logistics Blocker' | 'Labor issue' | 'Admin/Permit Delay' | 'Unclassified';


export interface SiteIssue {
    id? : number; // Local IndexedDB , auto-increment
    uuid: string;
    siteId: string;
    blockName: string;
    contractorId: string;
    rawNotes: string;
    aisummary?: string;
    severity: IssueSeverity;
    category: IssueCategory;
    status: IssueStatus;
    imageBlob?: Blob;
    syncStatus: |'PENDING_SYNC' | 'SYNCED' | 'FAILED';
    createdAt: string;
    updatedAt: string; 
}