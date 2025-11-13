import React from "react";
import SeatList from "./SeatList";
// import data
import seats from "./data-seat.json";
import BookingDetail from "./BookingDetail";

const BTBookingTicket = () => {
    return (
        <div className="p-10 bg-black/70 text-white max-w-6xl mx-auto rounded-xl shadow-2xl px-6 py-10 lg:px-12">
            <h2 className="text-2xl font-bold text-center text-yellow-300 uppercase mb-10">
                Đặt vé xem phim
            </h2>
            <div>
                <SeatList seats={seats} />
                <BookingDetail />
            </div>
        </div>
    );
};

export default BTBookingTicket;
