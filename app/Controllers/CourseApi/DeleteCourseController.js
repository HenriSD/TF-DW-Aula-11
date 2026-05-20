import CourseModel from "../../Models/CourseModel.js";

class DeleteCourseController {
    async handle(req, res) {
        try {
            const { id } = req.params;

            const course = await CourseModel.findByPk(id);

            if (!course) {
                return res.status(404).json({
                    message: "Curso não encontrado"
                });
            }

            await course.destroy();

            return res.status(200).json({
                message: "Curso removido com sucesso"
            });

        } catch (error) {
            return res.status(500).json({
                message: "Erro ao remover curso",
                error: error.message
            });
        }
    }
}

export default new DeleteCourseController();