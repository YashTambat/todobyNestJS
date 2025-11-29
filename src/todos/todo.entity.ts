import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';

// eslint-disable-next-line prettier/prettier
@Entity()
export class Todo {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  title: string;

  @Column({ nullable: true })
  description: string;

  @Column({ default: false })
  completed: boolean;
}
