import { Inject, Injectable } from "@nestjs/common";
import { CreateTaskDto } from './../dto/create-task-dto';
import { Client } from "pg";
import { Task } from "../entity/task.entity";
import { UpdateTaskDto } from "../dto/update.-task.dto";

@Injectable()
export class TaskService {

    constructor(
        @Inject('DATABASE_CONNECTION') private db: Client
    ) { }
    // Creacion variable task(tareas)
    private tasks: any[] = [];

    public async getTasks(): Promise<Task[]> {
        const query = `SELECT * FROM task order by id;`;
        const result = await this.db.query(query);

        return result.rows;
    }

    public async getTaskById(id: number): Promise<Task> {
        const query = `SELECT * FROM task WHERE id = ${id};`;
        const result = await this.db.query(query);

        return result.rows[0];
    }

    public async insertTask(task: CreateTaskDto): Promise<any> {
        const query = `INSERT INTO task (name, description, priority, user_id) VALUES ('${task.name}', '${task.description}', ${task.priority}, ${ task.user_id }) RETURNING *;`
        console.log(query);
        const result = await this.db.query(query)
        return result.rows;
    }

    public async updateTask(id:number, taskUpdate: UpdateTaskDto): Promise<any>{
            
            const task = await this.getTaskById(id);
            task.name = taskUpdate.name ?? task.name;
            task.description = taskUpdate.description ?? task.description;
            task.priority = taskUpdate.priority ?? task.priority;
            
            const query = `
            UPDATE public.task
            SET name = '${task.name}',
            description = '${task.description}',
            priority = '${task.priority}'
            WHERE id = ${id}
            RETURNING *
            `;
            const result = await this.db.query(query);

            return result.rows[0];
        }

    public async deleteTask(id: number): Promise<boolean> {
        const sql = `DELETE FROM task WHERE id = ${id}`;
        const result = await this.db.query(sql);
        console.log(result);

        return result.rowCount! > 0;
    }
}