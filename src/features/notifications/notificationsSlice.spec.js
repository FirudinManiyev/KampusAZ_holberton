import notificationsReducer, {
    NotificationFilters,
    setNotifications,
    markAsRead,
    setNotificationFilter,
    fetchNotifications,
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

test("pending state", () => {
    const state = notificationsReducer(
        undefined,
        {
            type: fetchNotifications.pending.type,
        }
    );

    expect(state.loading).toBe(true);
    expect(state.error).toBeNull();
});

test("fulfilled state", () => {
    const payload = [
        {
            id: 1,
            value: "React",
            isRead: false,
        },
    ];

    const state = notificationsReducer(
        undefined,
        {
            type: fetchNotifications.fulfilled.type,
            payload,
        }
    );

    expect(state.loading).toBe(false);
    expect(state.notifications).toEqual(payload);
});

test("rejected state", () => {
    const state = notificationsReducer(
        undefined,
        {
            type: fetchNotifications.rejected.type,
            error: {
                message: "Network Error",
            },
        }
    );

    expect(state.loading).toBe(false);
    expect(state.error).toBe("Network Error");
});