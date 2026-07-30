import coursesReducer, {
    setCourses,
    selectCourse,
    unselectCourse,
} from "./coursesSlice";

describe("coursesSlice", () => {
    test("should return initial state", () => {
        expect(coursesReducer(undefined, { type: "" })).toEqual({
            courses: [],
        });
    });

    test("should set courses", () => {
        const courses = [
            { id: 1, name: "React" },
            { id: 2, name: "Redux" },
        ];

        const state = coursesReducer(undefined, setCourses(courses));

        expect(state.courses).toEqual([
            { id: 1, name: "React", isSelected: false },
            { id: 2, name: "Redux", isSelected: false },
        ]);
    });

    test("should select course", () => {
        const initialState = {
            courses: [
                { id: 1, name: "React", isSelected: false },
                { id: 2, name: "Redux", isSelected: false },
            ],
        };

        const state = coursesReducer(initialState, selectCourse(1));

        expect(state.courses[0].isSelected).toBe(true);
        expect(state.courses[1].isSelected).toBe(false);
    });

    test("should unselect course", () => {
        const initialState = {
            courses: [
                { id: 1, name: "React", isSelected: true },
                { id: 2, name: "Redux", isSelected: false },
            ],
        };

        const state = coursesReducer(initialState, unselectCourse(1));

        expect(state.courses[0].isSelected).toBe(false);
    });
});