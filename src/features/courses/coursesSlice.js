import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    courses: [],
};

const coursesSlice = createSlice({
    name: "courses",
    initialState,
    reducers: {
        setCourses: (state, action) => {
            state.courses = action.payload.map((course) => ({
                ...course,
                isSelected: false,
            }));
        },

        selectCourse: (state, action) => {
            const course = state.courses.find(
                (course) => course.id === action.payload
            );

            if (course) {
                course.isSelected = true;
            }
        },

        unselectCourse: (state, action) => {
            const course = state.courses.find(
                (course) => course.id === action.payload
            );

            if (course) {
                course.isSelected = false;
            }
        },
    },
});

export const {
    setCourses,
    selectCourse,
    unselectCourse,
} = coursesSlice.actions;

export default coursesSlice.reducer;