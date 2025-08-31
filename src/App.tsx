import { useEffect, useState } from "react";
import reactLogo from "./assets/react.svg";
import { invoke } from "@tauri-apps/api/core";
import "./App.css";
import { Button } from "./components/ui/button";

function App() {
    const [greetMsg, setGreetMsg] = useState("");
    const [name, setName] = useState("");
    const [notes, setNotes] = useState<{ id: number; text: string }[]>([]);

    useEffect(() => {
        invoke("get_characters").then((characters) => console.log(characters));
    }, []);

    async function greet() {
        setName("Dan");
        // Learn more about Tauri commands at https://tauri.app/develop/calling-rust/
        setGreetMsg(await invoke("greet", { name }));
    }

    async function addNote() {
        const note = await invoke<{ id: number; text: string }>("add_note", {
            text: "A note",
        });
        setNotes([...notes, note]);
    }

    function clear() {
        setGreetMsg("");
        setNotes([]);
    }

    return (
        <main>
            <Button onClick={greet}>Say hello</Button>
            <Button onClick={clear}>Clear</Button>
            <p>{greetMsg}</p>
            <Button onClick={addNote}>Add note</Button>
            <ul>
                {notes.map((note) => (
                    <li key={note.id}>{note.text}</li>
                ))}
            </ul>
        </main>
    );
}

export default App;
