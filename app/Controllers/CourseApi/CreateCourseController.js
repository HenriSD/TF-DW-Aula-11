import CourseModel from "../../Models/CourseModel.js";

class CreateCourseController {
    async handle(req, res) {
        try {
            const data = req.body;

            const course = await CourseModel.create(data);

            return res.status(201).json(course);
        } catch (error) {
            return res.status(500).json({
                message: "Erro ao criar curso",
                error: error.message
            });
        }
    }
}

export default new CreateCourseController();