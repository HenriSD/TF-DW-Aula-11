import CourseModel from "../../Models/CourseModel.js";

class UpdateCourseController {
    async handle(req, res) {
        try {
            const { id } = req.params;
            const data = req.body;

            const course = await CourseModel.findByPk(id);

            if (!course) {
                return res.status(404).json({
                    message: "Curso não encontrado"
                });
            }

            await course.update(data);

            return res.status(200).json(course);

        } catch (error) {
            return res.status(500).json({
                message: "Erro ao atualizar curso",
                error: error.message
            });
        }
    }
}

export default new UpdateCourseController();