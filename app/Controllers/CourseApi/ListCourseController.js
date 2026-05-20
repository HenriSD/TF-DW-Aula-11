import CourseModel from "../../Models/CourseModel.js";

class ListCourseController {
    async handle(req, res) {
        try {
            const courses = await CourseModel.findAll();

            return res.status(200).json(courses);

        } catch (error) {
            return res.status(500).json({
                message: "Erro ao listar cursos",
                error: error.message
            });
        }
    }
}

export default new ListCourseController();