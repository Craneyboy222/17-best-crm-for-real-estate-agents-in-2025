import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, OneToMany } from 'typeorm';
import { User } from './User';
import { Product } from './Product';

@Entity()
export class Order {
  @PrimaryGeneratedColumn()
  id: number;

  @ManyToOne(() => User, user => user.orders)
  user: User;

  @OneToMany(() => Product, product => product.id)
  products: Product[];

  @Column('decimal', { precision: 10, scale: 2 })
  totalAmount: number;

  @Column('timestamp')
  orderDate: Date;
}