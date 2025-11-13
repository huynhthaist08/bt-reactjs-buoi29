import React from "react";
import SeatItem from "./SeatItem";

const SeatList = ({ seats }) => {
    return (
        <div className="flex flex-col items-center mb-10 gap-3">
            <div className="bg-orange-500 w-[300px] py-2 text-center font-semibold uppercase text-black rounded">
                Màn hình
            </div>
            <SeatItem seats={seats} />
        </div>
    );
};

export default SeatList;
