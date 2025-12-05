import { Toaster } from "react-hot-toast";

export default function ToasterWithSettings() {
    return (
        <Toaster
            position="top-right"
            toastOptions={{
                // Define default options
                className: "",
                duration: 5000,
                removeDelay: 1000,
                style: {
                    background: "#d6f6f7",
                    color: "#171717",
                    border: "1px solid #cbd5e1",
                },

                // Default options for specific types
                success: {
                    duration: 3000,
                    iconTheme: {
                        primary: "#15803d",
                        secondary: "#dcfce7",
                    },
                    style: {
                        background: "#dcfce7",
                        color: "#065f46",
                        border: "1px solid #bbf7d0",
                    },
                },
                error: {
                    duration: 3000,
                    iconTheme: {
                        primary: "#b91c1c",
                        secondary: "#fee2e2",
                    },
                    style: {
                        background: "#fee2e2",
                        color: "#7f1d1d",
                        border: "1px solid #fecaca",
                    },
                },
            }}
        />
    );
}
