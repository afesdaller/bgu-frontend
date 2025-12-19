"use client";
import Pagination from "@/components/buttons/pagination/Pagination";
import { useState } from "react";

export default function DbChange() {
    const [currentPage, setCurrentPage] = useState<number>(1);
    return (
        <div>
            <Pagination
                currentPage={currentPage}
                totalPages={50}
                onPageChange={(t) => {
                    console.log(t);
                    setCurrentPage(t);
                }}
            />
        </div>
    );
}
