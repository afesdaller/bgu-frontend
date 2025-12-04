"use client";
import { useState } from "react";
import styles from "./search.module.scss";

export default function Search() {
    const [input, setInput] = useState<string>("");

    return (
        <>
            <input
                className={styles.search}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                type="search"
            />
        </>
    );
}
