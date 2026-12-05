import { EntitySchema } from "typeorm";
const Result = new EntitySchema({
    name: "Result",
    tableName: "results",
    columns: {
        id: {
            primary: true,
            generated: true,
            type: "int"
        },

        student_name: {
            type: "varchar"
        },

        subject: {
            type: "varchar",

        },
        grade: {
            type: "varchar",
            nullable: true

        },
        marks: {
            type: "int",

        },



    }
})

export default Result;