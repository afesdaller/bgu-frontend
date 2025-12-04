"use client";
import { useState, ChangeEvent, useRef, useEffect } from "react";
import styles from "./authorization-input.module.scss";

interface Props {
    title: string;
    type: "password" | "email" | "text";
    options?: {
        minLength?: number;
        maxLingth?: number;
        regex?: {
            value: RegExp;
            error: string;
        };
        require?: boolean;
    };
    onValueChange: (value: string, validate: boolean) => void;
}

export default function AuthorizationInput(props: Props) {
    const [input, setInput] = useState<string>("");
    const [error, setError] = useState<string | null>(
        props.options?.require ? "Обов’язкове поле" : null
    );
    const inputRef = useRef<HTMLInputElement>(null);

    function changeInputHandler(e: ChangeEvent<HTMLInputElement>) {
        const value = e.target.value;
        let isError: boolean = false;
        setError(null);
        if (props.options) {
            if (props.options.require && value.trim() === "") {
                setError("Обов’язкове поле");
            }
            if (props.options.regex && !props.options.regex.value.test(value)) {
                setError(props.options.regex.error);
                isError = true;
            }
            if (
                props.options.minLength &&
                value.length < props.options.minLength
            ) {
                setError(
                    `${props.title} має бути більш ніж ${props.options.minLength} символов`
                );
                isError = true;
            }
            if (
                props.options.maxLingth &&
                value.length > props.options.maxLingth
            ) {
                setError(
                    `${props.title} не може бути більш ніж ${props.options.maxLingth} символов`
                );
                isError = true;
                return null;
            }
        }
        props.onValueChange(value, !isError);
        setInput(value);
        return value;
    }

    return (
        <div className={styles.container}>
            <p className={styles.title}>{props.title}</p>
            <input
                ref={inputRef}
                className={styles.input}
                type={props.type}
                value={input}
                onChange={changeInputHandler}
            />
            {error && <p className={styles.error}>{error}</p>}
        </div>
    );
}
