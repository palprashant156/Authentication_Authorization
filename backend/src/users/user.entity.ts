import { Entity, Column, PrimaryGeneratedColumn, OneToMany } from 'typeorm';
import { Todo } from '../todos/entities/todo.entity';

export enum UserRole {
    ADMIN = 'admin',
    USER = 'user',
}

@Entity()
export class User {
    @PrimaryGeneratedColumn()
    id: number;

    @Column({ unique: true })
    username: string;

    @Column()
    password: string;

    @Column({
        type: 'simple-array',
        default: 'user',
    })
    roles: UserRole[];

    @OneToMany(() => Todo, (todo) => todo.user)
    todos: Todo[];
}
