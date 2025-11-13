import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { btBookingTicketAction } from "./Redux/btBookingTicket.slice";

const SeatItem = ({ seats }) => {
    const dispatch = useDispatch();
    const { selectedSeats } = useSelector(
        (state) => state.btBookingTicketReducer
    );

    const handleToggleSeat = (seat) => {
        dispatch(btBookingTicketAction.toggleSeat(seat));
    };

    const isSeatSelected = (seatCode) =>
        selectedSeats.some((seat) => seat.soGhe === seatCode);

    return (
        <div className="flex flex-col items-center space-y-3">
            <div className="flex items-center gap-4">
                <div className="w-8" />
                {seats[0]?.danhSachGhe.map((col) => (
                    <div
                        key={col.soGhe}
                        className="w-8 text-center text-sm font-semibold text-yellow-300"
                    >
                        {col.soGhe}
                    </div>
                ))}
            </div>

            {seats.slice(1).map((row) => (
                <div key={row.hang} className="flex items-center gap-4">
                    <div className="w-8 text-center text-sm font-semibold text-yellow-300">
                        {row.hang}
                    </div>
                    {row.danhSachGhe.map((seat) => {
                        const selected = isSeatSelected(seat.soGhe);

                        const baseClass =
                            "w-8 h-8 rounded flex items-center justify-center border text-xs font-semibold";
                        const statusClass = selected
                            ? "bg-green-500 border-green-400 text-white"
                            : "bg-white/90 border-gray-300 text-gray-900";

                        return (
                            <button
                                key={seat.soGhe}
                                onClick={() => handleToggleSeat(seat)}
                                className={`${baseClass} ${statusClass}`}
                                aria-pressed={selected}
                                aria-label={`Ghế ${seat.soGhe}`}
                            >
                                {seat.soGhe.replace(row.hang, "")}
                            </button>
                        );
                    })}
                </div>
            ))}
        </div>
    );
};

export default SeatItem;
