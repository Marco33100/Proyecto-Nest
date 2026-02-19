import { Client } from 'pg';

export const databaseProviders = [
    {
        provide: 'DATABASE_CONNECTION',
        useFactory: async() => {   
            const client = new Client({
                host: 'localhost',
                port: 5432,
                user: 'postgres',
                password: 'password',
                database: 'mamr-db',
            });
            await client.connect();
            return client;
        }
        
    }];

