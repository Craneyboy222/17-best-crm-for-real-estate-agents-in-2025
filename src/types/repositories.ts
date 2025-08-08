import { QueryResult } from './database';
import { User, Lead, Contact, Opportunity, Task } from './models';

export interface UserRepository {
  findById(id: number): Promise<QueryResult<User>>;
  create(user: User): Promise<void>;
  update(user: User): Promise<void>;
  delete(id: number): Promise<void>;
}

export interface LeadRepository {
  findById(id: number): Promise<QueryResult<Lead>>;
  create(lead: Lead): Promise<void>;
  update(lead: Lead): Promise<void>;
  delete(id: number): Promise<void>;
}

export interface ContactRepository {
  findById(id: number): Promise<QueryResult<Contact>>;
  create(contact: Contact): Promise<void>;
  update(contact: Contact): Promise<void>;
  delete(id: number): Promise<void>;
}

export interface OpportunityRepository {
  findById(id: number): Promise<QueryResult<Opportunity>>;
  create(opportunity: Opportunity): Promise<void>;
  update(opportunity: Opportunity): Promise<void>;
  delete(id: number): Promise<void>;
}

export interface TaskRepository {
  findById(id: number): Promise<QueryResult<Task>>;
  create(task: Task): Promise<void>;
  update(task: Task): Promise<void>;
  delete(id: number): Promise<void>;
}