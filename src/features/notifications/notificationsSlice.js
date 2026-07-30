import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";

export const NotificationFilters = {
    DEFAULT: "DEFAULT",
    URGENT: "URGENT",
};

export const fetchNotifications = createAsyncThunk(
    "notifications/fetchNotifications",
    async () => {
        const response = await fetch("/notifications.json");

        if (!response.ok) {
            throw new Error("Failed to fetch notifications");
        }

        return await response.json();
    }
);

const initialState = {
    notifications: [],
    filter: NotificationFilters.DEFAULT,
    loading: false,
    error: null,
};

const notificationsSlice = createSlice({
    name: "notifications",
    initialState,
    reducers: {
        setNotifications: (state, action) => {
            state.notifications = action.payload;
        },

        markAsRead: (state, action) => {
            const notification = state.notifications.find(
                (notification) => notification.id === action.payload
            );

            if (notification) {
                notification.isRead = true;
            }
        },

        setNotificationFilter: (state, action) => {
            state.filter = action.payload;
        },
    },

    extraReducers: (builder) => {
        builder
            .addCase(fetchNotifications.pending, (state) => {
                state.loading = true;
                state.error = null;
            })

            .addCase(fetchNotifications.fulfilled, (state, action) => {
                state.loading = false;
                state.notifications = action.payload;
            })

            .addCase(fetchNotifications.rejected, (state, action) => {
                state.loading = false;
                state.error = action.error.message;
            });
    },
});

export const {
    setNotifications,
    markAsRead,
    setNotificationFilter,
} = notificationsSlice.actions;

export default notificationsSlice.reducer;