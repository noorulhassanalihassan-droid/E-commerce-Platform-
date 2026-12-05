import { EntitySchema } from "typeorm";

const User = new EntitySchema({
    name: "User",
    tableName: "users",
    columns: {
        id: {
            primary: true,
            generated: true,
            type: "int"
        },
        name: {
            type: "varchar"
        },
        email: {
            type: "varchar",
            unique: true
        },
        age: {
            type: "int",
            nullable: true
        }, password: {
            type: "varchar"
        }
    }
});

export default User;
