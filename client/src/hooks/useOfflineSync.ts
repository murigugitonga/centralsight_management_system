import { useLiveQuery } from "dexie-react-hooks";
import { useState, useEffect, useCallback } from "react";

import { db } from "../db/ahpDatabase";


export function useOfflineSync(){
    const [isOnline, setIsOnline] = useState<boolean>(navigator.onLine);
    const [isSyncing, setIsSyncing] = useState<boolean>(false);

    const pendingCount = useLiveQuery(
        () => db.issues.where('syncStatus').equals('PENDING_SYNC').count(), [], 0
    );

    const SyncPendingIssues = useCallback(async()=>{
        if(!navigator.onLine || isSyncing) return;

        const unsynced = await db.issues
            .where('syncStatus')
            .equals('PENDING_SYNC')
            .toArray();

        if (unsynced.length === 0) return;

        setIsSyncing(true);

        try {
            for(const issue of unsynced){
                // simulated network latency for local mock phase
                await new Promise((resolve) => setTimeout(resolve, 400));

                await db.issues.update(issue.id!, {
                    syncStatus: 'SYNCED',
                    updatedAt: new Date().toISOString(),
                });
            }
        } catch (error) {
            console.error('Background sync failed: ', error);
        } finally{
            setIsSyncing(false);
        }
    }, [isSyncing]);

    useEffect(()=>{
        const handleOnline = () =>{
            setIsOnline(true);
            SyncPendingIssues();
        };
        const handleOffline = () => setIsOnline(false);

        window.addEventListener('online', handleOnline);
        window.addEventListener('offline', handleOffline);

        return () =>{
            window.removeEventListener('online', handleOnline);
            window.removeEventListener('offline', handleOffline);
        };
    }, [SyncPendingIssues]);

    return { isOnline, isSyncing, pendingCount, SyncPendingIssues};
}

