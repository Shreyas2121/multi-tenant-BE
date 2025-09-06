import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  CreateDateColumn,
  UpdateDateColumn,
  DeleteDateColumn,
  Index,
  OneToOne,
} from 'typeorm';
import { Tenant } from './tenant.entity';
import { SubscriptionPlan } from 'src/enums/subscription.enum';

@Entity({ name: 'subscriptions' })
@Index(['tenantId', 'stripeSubscriptionId'])
export class Subscription {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ type: 'uuid', name: 'tenant_id' })
  tenantId: string;

  @Column({ length: 120, name: 'stripe_customer_id' })
  stripeCustomerId: string;

  @Column({ length: 120, name: 'stripe_subscription_id' })
  stripeSubscriptionId: string;

  @Column({
    enum: SubscriptionPlan,
    default: SubscriptionPlan.FREE,
    name: 'plan',
    type: 'enum',
  })
  plan: SubscriptionPlan;

  @Column({ type: 'timestamptz', nullable: true, name: 'current_period_end' })
  currentPeriodEnd: Date;

  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;

  @UpdateDateColumn({ name: 'updated_at' })
  updatedAt: Date;

  @DeleteDateColumn({ name: 'deleted_at' })
  deletedAt: Date;

  @OneToOne(() => Tenant, (t) => t.subscription, { onDelete: 'CASCADE' })
  tenant: Tenant;
}
