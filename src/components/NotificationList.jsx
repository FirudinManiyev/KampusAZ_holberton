import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
    fetchNotifications,
    markAsRead,
} from "../features/notifications/notificationsSlice";

function NotificationList() {
    const dispatch = useDispatch();

    const { notifications, loading, error } = useSelector(
        (state) => state.notifications
    );

    useEffect(() => {
        dispatch(fetchNotifications());
    }, [dispatch]);

    if (loading) {
        return <p>Yüklənir...</p>;
    }

    if (error) {
        return <p>Xəta: {error}</p>;
    }

    if (notifications.length === 0) {
        return <p>Bildiriş yoxdur</p>;
    }

    return (
        <div>
            <h2>Bildirişlər</h2>

            <ul>
                {notifications.map((notification) => (
                    <li
                        key={notification.id}
                        onClick={() => dispatch(markAsRead(notification.id))}
                        style={{ cursor: "pointer", marginBottom: "8px" }}
                    >
                        {notification.value}
                        {notification.isRead && " (oxundu)"}
                    </li>
                ))}
            </ul>
        </div>
    );
}

export default NotificationList;