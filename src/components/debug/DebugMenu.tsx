import { useState, useEffect } from "react";
import { invoke } from "@tauri-apps/api/core";

// Simple dialog component
const Dialog = ({
    isOpen,
    onClose,
    children,
}: {
    isOpen: boolean;
    onClose: () => void;
    children: React.ReactNode;
}) => {
    if (!isOpen) return null;

    return (
        <div
            style={{
                position: "fixed",
                top: 0,
                left: 0,
                right: 0,
                bottom: 0,
                backgroundColor: "rgba(0,0,0,0.5)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                zIndex: 9999,
            }}
        >
            <div
                style={{
                    backgroundColor: "white",
                    borderRadius: "8px",
                    width: "90%",
                    maxWidth: "1200px",
                    height: "80vh",
                    display: "flex",
                    flexDirection: "column",
                    overflow: "hidden",
                }}
            >
                {children}
            </div>
        </div>
    );
};

// Simple button component
const Button = ({
    onClick,
    children,
    variant = "default",
    size = "default",
    style = {},
}: {
    onClick: () => void;
    children: React.ReactNode;
    variant?: "default" | "outline";
    size?: "default" | "sm" | "lg";
    style?: React.CSSProperties;
}) => {
    const baseStyle: React.CSSProperties = {
        padding: "0.5rem 1rem",
        borderRadius: "4px",
        border: "1px solid #ccc",
        backgroundColor: variant === "outline" ? "transparent" : "#f0f0f0",
        cursor: "pointer",
        fontSize: size === "sm" ? "0.875rem" : "1rem",
        ...style,
    };

    return (
        <button style={baseStyle} onClick={onClick}>
            {children}
        </button>
    );
};

export function DebugMenu() {
    const [logs, setLogs] = useState<string[]>([]);
    const [systemInfo, setSystemInfo] = useState<Record<string, any>>({});
    const [isOpen, setIsOpen] = useState(false);

    useEffect(() => {
        console.log("DebugMenu mounted, checking system info...");
        invoke("get_system_info")
            .then((info) => console.log("System info:", info))
            .catch((error) =>
                console.error("Error getting system info:", error)
            );
    }, []);

    useEffect(() => {
        if (!isOpen) return;

        // Capture console logs
        const originalConsole = {
            log: console.log,
            error: console.error,
            warn: console.warn,
            info: console.info,
        };

        const interceptLog =
            (type: "log" | "error" | "warn" | "info") =>
            (...args: any[]) => {
                const timestamp = new Date().toISOString();
                const messages = args.map((arg) =>
                    typeof arg === "object"
                        ? JSON.stringify(arg, null, 2)
                        : String(arg)
                );

                setLogs((prev) => [
                    ...prev,
                    `[${timestamp}] [${type.toUpperCase()}] ${messages.join(
                        " "
                    )}`,
                ]);

                // Call original console method
                originalConsole[type](...args);
            };

        // Override console methods
        console.log = interceptLog("log");
        console.error = interceptLog("error");
        console.warn = interceptLog("warn");
        console.info = interceptLog("info");

        // Get system info
        const getSystemInfo = async () => {
            try {
                const info = await invoke("get_system_info");
                setSystemInfo(info as Record<string, any>);
            } catch (error) {
                console.error("Failed to get system info:", error);
            }
        };

        getSystemInfo();

        // Cleanup
        return () => {
            console.log = originalConsole.log;
            console.error = originalConsole.error;
            console.warn = originalConsole.warn;
            console.info = originalConsole.info;
        };
    }, [isOpen]);

    const clearLogs = () => setLogs([]);
    const toggleDebug = () => setIsOpen(!isOpen);

    return (
        <>
            <button
                onClick={toggleDebug}
                style={{
                    position: "fixed",
                    bottom: "1rem",
                    right: "1rem",
                    padding: "0.5rem 1rem",
                    backgroundColor: "#4CAF50",
                    color: "white",
                    border: "none",
                    borderRadius: "4px",
                    cursor: "pointer",
                    zIndex: 1000,
                }}
            >
                Debug
            </button>

            {isOpen && (
                <div
                    style={{
                        position: "absolute",
                        top: "1rem",
                        right: "1rem",
                        bottom: "1rem",
                        width: "400px",
                        display: "flex",
                        flexDirection: "column",
                        height: "100%",
                        backgroundColor: "#101010",
                    }}
                >
                    <div
                        style={{
                            // display: "grid",
                            // gridTemplateColumns: "1fr 1fr",
                            gap: "1rem",
                            flex: 1,
                            overflow: "hidden",
                            padding: "1rem",
                        }}
                    >
                        <div
                            style={{
                                border: "1px solid #eee",
                                borderRadius: "4px",
                                display: "flex",
                                flexDirection: "column",
                                overflow: "hidden",
                            }}
                        >
                            <div
                                style={{
                                    padding: "0.5rem 1rem",
                                    borderBottom: "1px solid #eee",
                                    display: "flex",
                                    justifyContent: "space-between",
                                    alignItems: "center",
                                }}
                            >
                                <h3 style={{ margin: 0 }}>Console Logs</h3>
                                <Button
                                    onClick={clearLogs}
                                    variant="outline"
                                    size="sm"
                                >
                                    Clear
                                </Button>
                            </div>
                            <div
                                style={{
                                    flex: 1,
                                    position: "relative",
                                }}
                            >
                                <div
                                    style={{
                                        inset: 0,
                                        overflow: "auto",
                                        padding: "1rem",
                                        height: "500px",
                                        backgroundColor: "#101010",
                                        fontFamily: "monospace",
                                        fontSize: "12px",
                                        whiteSpace: "pre-wrap",
                                        overflowY: "auto",
                                        color: "white",
                                    }}
                                >
                                    {logs.length === 0
                                        ? "No logs yet..."
                                        : logs.join("\n")}
                                </div>
                            </div>
                        </div>

                        {/* <div
                        style={{
                            border: "1px solid #eee",
                            borderRadius: "4px",
                            display: "flex",
                            flexDirection: "column",
                            overflow: "hidden",
                        }}
                    >
                        <div
                            style={{
                                padding: "0.5rem 1rem",
                                borderBottom: "1px solid #eee",
                            }}
                        >
                            <h3 style={{ margin: 0 }}>System Info</h3>
                        </div>
                        <pre
                            style={{
                                flex: 1,
                                margin: 0,
                                padding: "1rem",
                                overflow: "auto",
                                backgroundColor: "#101010",
                                fontFamily: "monospace",
                                fontSize: "12px",
                                whiteSpace: "pre-wrap",
                            }}
                        >
                            {JSON.stringify(systemInfo, null, 2)}
                        </pre>
                    </div> */}
                    </div>
                </div>
            )}
        </>
    );
}
