import { configureStore } from "@reduxjs/toolkit";
import { btBookingTicketReducer } from "../BTBookingTicket/Redux/btBookingTicket.slice";

export const store = configureStore({
    reducer: {
        btBookingTicketReducer,
    },
});
