import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

@Entity()
export class AuditLog {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ length: 255 })
  action: string;

  @Column('text')
  details: string;

  @Column('timestamp')
  timestamp: Date;

  @Column({ length: 255 })
  performedBy: string;
}