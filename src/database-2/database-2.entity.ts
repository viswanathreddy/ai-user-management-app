import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

// Intent: Postgres DB to store user data
user schema
username, password, name, created_at
@Entity()
export class Database2 {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ nullable: true })
  name: string;
}
