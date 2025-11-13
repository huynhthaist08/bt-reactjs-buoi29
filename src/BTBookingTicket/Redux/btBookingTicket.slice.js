import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    selectedSeats: [],
};

const btBookingTicketSlice = createSlice({
    name: "btBookingTicket",
    initialState,
    reducers: {
        toggleSeat(state, action) {
            const seat = action.payload;
            const seatIndex = state.selectedSeats.findIndex(
                (item) => item.soGhe === seat.soGhe
            );

            if (seatIndex !== -1) {
                state.selectedSeats.splice(seatIndex, 1);
            } else {
                state.selectedSeats.push(seat);
            }
        },
    },
});

export const btBookingTicketReducer = btBookingTicketSlice.reducer;
export const btBookingTicketAction = btBookingTicketSlice.actions;
