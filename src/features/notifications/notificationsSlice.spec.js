import notificationsReducer, {
    NotificationFilters,
    setNotifications,
    markAsRead,
    setNotificationFilter,
} from "./notificationsSlice";

describe("notificationsSlice", () => {
    test("should return initial state", () => {
        expect(notificationsReducer(undefined, { type: "" })).toEqual({
            notifications: [],
            filter: NotificationFilters.DEFAULT,
            loading: false,
            error: null,
        });
    });

    test("should set notifications", () => {
        const notifications = [
            {
                id: 1,
                value: "Task 1",
                isRead: false,
            },
        ];

        const state = notificationsReducer(
            undefined,
            setNotifications(notifications)
        );

        expect(state.notifications).toEqual(notifications);
    });

    test("should mark notification as read", () => {
        const initialState = {
            notifications: [
                {
                    id: 1,
                    value: "Task 1",
                    isRead: false,
                },
            ],
            filter: NotificationFilters.DEFAULT,
            loading: false,
            error: null,
        };

        const state = notificationsReducer(initialState, markAsRead(1));

        expect(state.notifications[0].isRead).toBe(true);
    });

    test("should change notification filter", () => {
        const state = notificationsReducer(
            undefined,
            setNotificationFilter(NotificationFilters.URGENT)
        );

        expect(state.filter).toBe(NotificationFilters.URGENT);
    });
});