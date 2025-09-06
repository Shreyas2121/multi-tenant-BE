import { env } from 'src/config/env';
import { AuditLog } from 'src/entities/audit-log';
import { Project } from 'src/entities/project.entity';
import { Session } from 'src/entities/session.entity';
import { Subscription } from 'src/entities/subscription.entity';
import { Task } from 'src/entities/task.entity';
import { Tenant } from 'src/entities/tenant.entity';
import { User } from 'src/entities/user.entity';
import { DataSource, DataSourceOptions } from 'typeorm';

const dataSourceOptions: DataSourceOptions = {
  type: 'postgres',
  host: env.host,
  port: env.port,
  username: env.username,
  password: env.password,
  database: env.database,
  entities: [Tenant, User, Project, Task, Subscription, AuditLog, Session],
  migrations: ['dist/migrations/*.js'],
  synchronize: true,
};

const dataSource = new DataSource(dataSourceOptions);

export default dataSource;
