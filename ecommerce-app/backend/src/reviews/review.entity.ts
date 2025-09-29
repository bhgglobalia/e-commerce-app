import { Product } from "../products/product.entity";
import { User } from "../users/user.entity";
import { Column, CreateDateColumn, Entity, ManyToOne, PrimaryGeneratedColumn } from "typeorm";

@Entity('reviews')
export class Review{
    @PrimaryGeneratedColumn('uuid')
    id:string;

    @ManyToOne(() => Product,(product)=>product.reviews,{onDelete:'CASCADE'})
    product:Product;

    @ManyToOne(() =>User,(user) =>user.reviews,{onDelete:'CASCADE'})
    user:User;

    @Column({type:'text'})
    comment:string;
    
    @Column({nullable:true})
    reply?:string;

    @Column({type:'int'})
    rating:number;

    @CreateDateColumn()
    createdAt:Date;
}