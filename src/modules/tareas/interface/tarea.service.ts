import { Inject, Injectable } from "@nestjs/common";
import { CreateTaskDto } from './../dto/create-task-dto';
import { Client } from "pg";

@Injectable()
export class TaskService {

    constructor(
        @Inject('DATABASE_CONNECTION') private db: Client
    ) { }
    // Creacion variable task(tareas)
    private tasks: any[] = [];

    public async getTasks(): Promise<any[]> {
        const query = `SELECT * FROM task;`;
        const result = await this.db.query(query);

        return result.rows;
    }

    public async getTaskById(id: number): Promise<any> {
        const query = `SELECT * FROM task WHERE id = ${id};`;
        const result = await this.db.query(query);

        return result.rows;
    }

    public async insertTask(task: CreateTaskDto): Promise<any> {
        const query = `INSERT INTO task (name, description, priority, user_id) VALUES ('${task.name}', '${task.description}', ${task.priority}, ${ task.user_id }) RETURNING *;`
        console.log(query);
        const result = await this.db.query(query)
        return result.rows;
    }

    public async updateTask(id: number, task: any): Promise<any> {
        const query = 
        `UPDATE task 
        SET name = '${task.name}', 
        description = '${task.description}', 
        priority = ${task.priority} 
        WHERE id = ${id} 
        RETURNING *;
        `
        const result = await this.db.query(query);
        return result.rows[0];
    };

    public deleteTask(id: number): string {
        const array = this.tasks.filter((data) => data.id != id)
        this.tasks = array;
        return `Task Deleted`;
    }
}