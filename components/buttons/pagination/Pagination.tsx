"use client";
import Link from "next/link";
import { FaArrowAltCircleLeft, FaArrowAltCircleRight } from "react-icons/fa";
import styles from "./pagination.module.scss";

interface Props {
    currentPage: number;
    totalPages: number;
    onPageChange?: (page: number) => void;
    hrefBuilder?: (page: number) => string;
}

const MAX_VISIBLE_BUTTONS = 5;

export default function Pagination(props: Props) {
    if (props.totalPages <= 1) {
        return null;
    }

    const maxVisibleButtons = Math.min(MAX_VISIBLE_BUTTONS, props.totalPages);

    const buttonsArr = Array.from({
        length: maxVisibleButtons,
    });

    const half = Math.floor(maxVisibleButtons / 2);

    let start = props.currentPage - half > 0 ? props.currentPage - half : 1;
    const end = Math.min(props.totalPages, start + maxVisibleButtons - 1);

    if (end - start + 1 < maxVisibleButtons) {
        start = Math.max(1, end - maxVisibleButtons + 1);
    }

    function renderButton(page: number, render: React.ReactNode) {
        if (props.hrefBuilder) {
            return (
                <Link key={page} href={props.hrefBuilder(page)}>
                    {render}
                </Link>
            );
        }

        return (
            <button
                key={page}
                onClick={() => props.onPageChange?.(page)}
                className={`${props.currentPage === page && styles.disable}`}
            >
                {render}
            </button>
        );
    }

    return (
        <div className={styles.container}>
            {renderButton(
                props.currentPage - 1 === 0
                    ? props.currentPage
                    : props.currentPage - 1,
                <FaArrowAltCircleLeft
                    className={`${styles.arrow} ${
                        props.currentPage - 1 === 0 && styles.disable
                    }`}
                />
            )}
            {buttonsArr.map((_, i) => {
                return renderButton(
                    i + start,
                    <p
                        className={`${styles.btn} ${
                            props.currentPage === i + start && styles.disable
                        }`}
                    >
                        {i + start}
                    </p>
                );
            })}
            {renderButton(
                props.currentPage + 1 > props.totalPages
                    ? props.currentPage
                    : props.currentPage + 1,
                <FaArrowAltCircleRight
                    className={`${styles.arrow} ${
                        props.currentPage + 1 > props.totalPages &&
                        styles.disable
                    }`}
                />
            )}
        </div>
    );
}
