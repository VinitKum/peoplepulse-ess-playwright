import Database from "better-sqlite3";

export interface LeaveRecord {
    id: number;
    employee_id: number;
    leave_type: string;
    start_date: string;
    end_date: string;
    reason: string;
    status: string;
}

const DB_PATH = String.raw`D:\InterviewPrepration\Interview Questions and Answers\PlayWrightTypecriptFrameworkPracticeLab\ESS-Portal-Local-Project\ess-portal\server\data\ess.db`;

export function getLeaveById(id: number): LeaveRecord | undefined {

    // Open database in read-only mode
    const db = new Database(DB_PATH, {
        readonly: true
    });

    try {

        // Execute SELECT query
        const leave = db.prepare(`
            SELECT
                id,
                employee_id,
                leave_type,
                start_date,
                end_date,
                reason,
                status
            FROM leaves
            WHERE id = ?
        `).get(id) as LeaveRecord | undefined;

        return leave;

    } finally {

        // Always close database connection
        db.close();

    }
}

export function getLeaveByReason(
    reason: string
): LeaveRecord | undefined {

    const db = new Database(DB_PATH, {
        readonly: true
    });

    try {
        const leave = db.prepare(`
            SELECT
                id,
                employee_id,
                leave_type,
                start_date,
                end_date,
                reason,
                status
            FROM leaves
            WHERE reason = ?
        `).get(reason) as LeaveRecord | undefined;

        return leave;

    } finally {
        db.close();
    }
}
