import { invoke } from "@tauri-apps/api/core";
import Database from "@tauri-apps/plugin-sql";
import { toast } from "sonner";

export const DB = await getDbConnection();

async function getDbConnection(): Promise<Database> {
    try {
        const path = await invoke<string>("get_sqlite_db_path");
        const db = await Database.load(`sqlite:${path}`);
        return db;
    } catch (error) {
        toast.error("Failed to load database");
        throw error;
    }
}
