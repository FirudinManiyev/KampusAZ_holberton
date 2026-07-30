import { useDispatch, useSelector } from "react-redux";
import {
    selectCourse,
    unselectCourse,
} from "../features/courses/coursesSlice";

function CourseList() {
    const dispatch = useDispatch();

    const courses = useSelector(
        (state) => state.courses.courses
    );

    if (courses.length === 0) {
        return <p>Kurs yoxdur</p>;
    }

    return (
        <ul>
            {courses.map((course) => (
                <li key={course.id}>
                    <label>
                        <input
                            type="checkbox"
                            checked={course.isSelected}
                            onChange={() =>
                                dispatch(
                                    course.isSelected
                                        ? unselectCourse(course.id)
                                        : selectCourse(course.id)
                                )
                            }
                        />
                        {course.name}
                    </label>
                </li>
            ))}
        </ul>
    );
}

export default CourseList;