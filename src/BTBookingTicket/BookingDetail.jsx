import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { btBookingTicketAction } from "./Redux/btBookingTicket.slice";

const BookingDetail = () => {
    const dispatch = useDispatch();
    const { selectedSeats } = useSelector(
        (state) => state.btBookingTicketReducer
    );

    const total = selectedSeats.reduce((sum, seat) => sum + seat.gia, 0);

    const handleToggleSeat = (seat) => {
        dispatch(btBookingTicketAction.toggleSeat(seat));
    };

    return (
        <div className="rounded-xl bg-white/5 p-6 backdrop-blur">
            <h2 className="text-2xl font-bold uppercase text-yellow-300">
                Danh sách ghế bạn chọn
            </h2>

            <div className="mt-6 space-y-4 text-sm">
                <div className="flex items-center gap-3">
                    <span className="h-6 w-6 rounded border border-orange-400 bg-orange-500" />
                    <p>Ghế đã đặt</p>
                </div>
                <div className="flex items-center gap-3">
                    <span className="h-6 w-6 rounded border border-green-400 bg-green-500" />
                    <p>Ghế đang chọn</p>
                </div>
                <div className="flex items-center gap-3">
                    <span className="h-6 w-6 rounded border border-gray-300 bg-white/90" />
                    <p>Ghế chưa đặt</p>
                </div>
            </div>

            <div className="mt-6 overflow-hidden rounded-lg border border-white/10">
                <table className="w-full border-collapse text-sm text-white">
                    <thead className="bg-white/10 text-left uppercase tracking-wide text-xs">
                        <tr>
                            <th className="px-4 py-3">Số ghế</th>
                            <th className="px-4 py-3">Giá</th>
                            <th className="px-4 py-3 text-center">Bỏ chọn</th>
                        </tr>
                    </thead>
                    <tbody>
                        {selectedSeats.length === 0 ? (
                            <tr>
                                <td
                                    colSpan={3}
                                    className="px-4 py-5 text-center text-gray-300"
                                >
                                    Chưa chọn ghế nào.
                                </td>
                            </tr>
                        ) : (
                            selectedSeats.map((seat) => (
                                <tr
                                    key={seat.soGhe}
                                    className="border-t border-white/10"
                                >
                                    <td className="px-4 py-3 font-semibold text-yellow-200">
                                        {seat.soGhe}
                                    </td>
                                    <td className="px-4 py-3">
                                        {seat.gia.toLocaleString("vi-VN")}đ
                                    </td>
                                    <td className="px-4 py-3 text-center">
                                        <button
                                            onClick={() =>
                                                handleToggleSeat(seat)
                                            }
                                            className="font-semibold text-red-400 transition hover:text-red-300"
                                            aria-label={`Bỏ chọn ghế ${seat.soGhe}`}
                                        >
                                            X
                                        </button>
                                    </td>
                                </tr>
                            ))
                        )}
                    </tbody>
                    <tfoot className="bg-white/5 font-semibold">
                        <tr>
                            <td className="px-4 py-3 uppercase">Tổng tiền</td>
                            <td
                                className="px-4 py-3 text-yellow-300"
                                colSpan={2}
                            >
                                {total.toLocaleString("vi-VN")}đ
                            </td>
                        </tr>
                    </tfoot>
                </table>
            </div>
        </div>
    );
};

export default BookingDetail;
