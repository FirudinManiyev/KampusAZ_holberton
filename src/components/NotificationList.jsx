import { useDispatch, useSelector } from "react-redux";
import { markAsRead } from "../features/notifications/notificationsSlice";

function NotificationList() {
    const dispatch = useDispatch();

    const notifications = useSelector(
        (state) => state.notifications.notifications
    );

    if (notifications.length === 0) {
        return <p>Bildiriş yoxdur</p>;
    }

    return (
        <ul>
            {notifications.map((notification) => (
                <li
                    key={notification.id}
                    onClick={() => dispatch(markAsRead(notification.id))}
                    style={{ cursor: "pointer" }}
                >
                    {notification.value}
                    {notification.isRead && " (oxundu)"}
                </li>
            ))}
        </ul>
    );
}

export default NotificationList;