import {EntitySchema} from"typeorm"
export const Item=new EntitySchema({
    name:"Item",
    tableName:"items",
    columns:{
        id:{type:Number,primary:true,generated:true},
        name:{type:String}

    }
})